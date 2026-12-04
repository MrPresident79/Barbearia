-- SOMENTE em banco de demonstração separado.
INSERT INTO services (id,name,description,price,duration,sort_order) VALUES
('demo-cut','Corte masculino','Corte personalizado',4500,40,1),('demo-beard','Barba','Modelagem e acabamento',3500,30,2),('demo-combo','Corte + barba','Atendimento combinado',7500,60,3),('demo-brow','Sobrancelha','Acabamento',1500,15,4),('demo-kids','Corte infantil','Corte infantil',4000,40,5),('demo-finish','Acabamento','Contornos',2000,20,6);
INSERT INTO professionals (id,name,description,commission_bps) VALUES ('demo-pro1','Profissional A (demo)','Perfil ilustrativo',4000),('demo-pro2','Profissional B (demo)','Perfil ilustrativo',4000);
INSERT INTO professional_services SELECT professionals.id,services.id FROM professionals CROSS JOIN services WHERE professionals.id LIKE 'demo-%' AND services.id LIKE 'demo-%';
INSERT INTO business_hours SELECT 'demo-hour-'||value,value,540,1140 FROM json_each('[1,2,3,4,5,6]');
INSERT INTO professional_hours SELECT professionals.id||'-'||value,professionals.id,value,540,1140 FROM professionals CROSS JOIN json_each('[1,2,3,4,5,6]') WHERE professionals.id LIKE 'demo-%';
