-- AXIOM Climate Intelligence — database schema (reference)
-- The live project already has these tables seeded. This file documents the
-- schema for reproducibility. The live `alerts` table includes a `time_label`
-- column (shown below) which is not in the original megaprompt draft.

-- Climate KPI metrics (time-series)
CREATE TABLE IF NOT EXISTS climate_metrics (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  recorded_at timestamptz DEFAULT now(),
  co2_emissions_gt numeric(6,2),
  carbon_offset_gt numeric(6,2),
  forest_coverage_pct numeric(5,2),
  renewable_energy_pct numeric(5,2),
  air_quality_index integer,
  biodiversity_score numeric(5,2)
);

-- Regional data
CREATE TABLE IF NOT EXISTS regions (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  type text CHECK (type IN ('forest','energy','bio','monitor')),
  lat numeric(9,6),
  lng numeric(9,6),
  metric_label text,
  metric_value text,
  status text DEFAULT 'active',
  created_at timestamptz DEFAULT now()
);

-- Climate alerts (note: time_label is present in the live schema)
CREATE TABLE IF NOT EXISTS alerts (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  region_id uuid REFERENCES regions(id),
  level text CHECK (level IN ('CRITICAL','HIGH','ELEVATED','MODERATE','INFO')),
  title text NOT NULL,
  description text,
  time_label text,
  is_read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Carbon offset history (for chart)
CREATE TABLE IF NOT EXISTS carbon_history (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  month text NOT NULL,
  year integer NOT NULL,
  offset_gt numeric(6,2),
  emissions_gt numeric(6,2),
  recorded_at timestamptz DEFAULT now()
);

-- Row Level Security
ALTER TABLE climate_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE regions ENABLE ROW LEVEL SECURITY;
ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE carbon_history ENABLE ROW LEVEL SECURITY;

-- Public read policy (anon/publishable key can read)
CREATE POLICY "public read" ON climate_metrics FOR SELECT USING (true);
CREATE POLICY "public read" ON regions FOR SELECT USING (true);
CREATE POLICY "public read" ON alerts FOR SELECT USING (true);
CREATE POLICY "public read" ON carbon_history FOR SELECT USING (true);

-- Seed data ------------------------------------------------------------------

INSERT INTO climate_metrics (co2_emissions_gt, carbon_offset_gt, forest_coverage_pct, renewable_energy_pct, air_quality_index, biodiversity_score)
VALUES (36.8, 12.3, 31.2, 38.7, 42, 87.4);

INSERT INTO carbon_history (month, year, offset_gt, emissions_gt) VALUES
('Jan',2024,8.2,42.1),('Feb',2024,8.6,41.8),('Mar',2024,9.1,41.2),
('Apr',2024,9.8,40.9),('May',2024,10.2,40.1),('Jun',2024,10.9,39.6),
('Jul',2024,11.4,39.1),('Aug',2024,11.8,38.7),('Sep',2024,12.1,38.2),
('Oct',2024,12.3,37.9),('Nov',2024,12.6,37.4),('Dec',2024,12.9,36.8);

INSERT INTO regions (name, type, lat, lng, metric_label, metric_value) VALUES
('Amazon Rainforest Conservation Zone','forest',-3.4653,-62.2159,'CO₂/yr','4.8 Mt'),
('Siberian Taiga Reforestation','forest',61.524,105.3188,'area','2.1M ha'),
('North Sea Wind Farms','energy',51.1657,10.4515,'capacity','67.5%'),
('Gobi Desert Solar Initiative','energy',35.8617,104.1954,'output','8,420 TWh'),
('California Solar Valley','energy',36.7783,-119.4179,'grid share','38.7%'),
('Nairobi Biodiversity Corridor','bio',-1.2921,36.8219,'species','1,284'),
('Great Barrier Reef Monitoring','bio',-18.2871,147.6992,'health','87.4'),
('Iceland Carbon Capture Station','monitor',64.9631,-19.0208,'net','−6.1 Mt'),
('Midwest Agricultural Sensors','monitor',37.0902,-95.7129,'points','4,291'),
('Indian Solar Parks','energy',20.5937,78.9629,'growth','+4.2% YoY'),
('Australian Bushland Recovery','forest',-25.2744,133.7751,'recovered','180k ha'),
('UK Offshore Wind Network','energy',55.3781,-3.436,'capacity','12.7 GW'),
('European Air Quality Grid','monitor',48.8566,2.3522,'stations','2,841'),
('Sydney Renewable Hub','energy',-33.8688,151.2093,'solar','94% days'),
('Nordic Forest Stewardship','forest',60.472,8.4689,'coverage','37.4%');

INSERT INTO alerts (level, title, description, time_label) VALUES
('CRITICAL','Southeast Asia Flood Risk','92% probability index exceeded threshold','2 min ago'),
('HIGH','Amazon Deforestation Alert','Satellite detected 1,240 hectares cleared','18 min ago'),
('INFO','New Monitoring Station Online','Iceland Carbon Capture Station reporting nominal','3 hr ago'),
('MODERATE','Coral Bleaching Warning','Great Barrier Reef thermal stress index elevated','6 hr ago');
