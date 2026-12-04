CREATE TABLE schedule_revision (id INTEGER PRIMARY KEY CHECK(id=1), revision INTEGER NOT NULL CHECK(revision>=0));
INSERT INTO schedule_revision VALUES (1,0);
CREATE TRIGGER rev_business_hours_insert AFTER INSERT ON business_hours BEGIN UPDATE schedule_revision SET revision=revision+1 WHERE id=1; END;
CREATE TRIGGER rev_business_hours_update AFTER UPDATE ON business_hours BEGIN UPDATE schedule_revision SET revision=revision+1 WHERE id=1; END;
CREATE TRIGGER rev_business_hours_delete AFTER DELETE ON business_hours BEGIN UPDATE schedule_revision SET revision=revision+1 WHERE id=1; END;
CREATE TRIGGER rev_professional_hours_insert AFTER INSERT ON professional_hours BEGIN UPDATE schedule_revision SET revision=revision+1 WHERE id=1; END;
CREATE TRIGGER rev_professional_hours_update AFTER UPDATE ON professional_hours BEGIN UPDATE schedule_revision SET revision=revision+1 WHERE id=1; END;
CREATE TRIGGER rev_professional_hours_delete AFTER DELETE ON professional_hours BEGIN UPDATE schedule_revision SET revision=revision+1 WHERE id=1; END;
CREATE TRIGGER rev_professionals_insert AFTER INSERT ON professionals BEGIN UPDATE schedule_revision SET revision=revision+1 WHERE id=1; END;
CREATE TRIGGER rev_professionals_update AFTER UPDATE ON professionals BEGIN UPDATE schedule_revision SET revision=revision+1 WHERE id=1; END;
CREATE TRIGGER rev_professionals_delete AFTER DELETE ON professionals BEGIN UPDATE schedule_revision SET revision=revision+1 WHERE id=1; END;
CREATE TRIGGER rev_professional_services_insert AFTER INSERT ON professional_services BEGIN UPDATE schedule_revision SET revision=revision+1 WHERE id=1; END;
CREATE TRIGGER rev_professional_services_update AFTER UPDATE ON professional_services BEGIN UPDATE schedule_revision SET revision=revision+1 WHERE id=1; END;
CREATE TRIGGER rev_professional_services_delete AFTER DELETE ON professional_services BEGIN UPDATE schedule_revision SET revision=revision+1 WHERE id=1; END;
CREATE TRIGGER rev_services_insert AFTER INSERT ON services BEGIN UPDATE schedule_revision SET revision=revision+1 WHERE id=1; END;
CREATE TRIGGER rev_services_update AFTER UPDATE ON services BEGIN UPDATE schedule_revision SET revision=revision+1 WHERE id=1; END;
CREATE TRIGGER rev_services_delete AFTER DELETE ON services BEGIN UPDATE schedule_revision SET revision=revision+1 WHERE id=1; END;
CREATE TRIGGER rev_site_settings_insert AFTER INSERT ON site_settings BEGIN UPDATE schedule_revision SET revision=revision+1 WHERE id=1; END;
CREATE TRIGGER rev_site_settings_update AFTER UPDATE ON site_settings BEGIN UPDATE schedule_revision SET revision=revision+1 WHERE id=1; END;
CREATE TRIGGER rev_site_settings_delete AFTER DELETE ON site_settings BEGIN UPDATE schedule_revision SET revision=revision+1 WHERE id=1; END;
CREATE TRIGGER rev_schedule_blocks_insert AFTER INSERT ON schedule_blocks BEGIN UPDATE schedule_revision SET revision=revision+1 WHERE id=1; END;
CREATE TRIGGER rev_schedule_blocks_update AFTER UPDATE ON schedule_blocks BEGIN UPDATE schedule_revision SET revision=revision+1 WHERE id=1; END;
CREATE TRIGGER rev_schedule_blocks_delete AFTER DELETE ON schedule_blocks BEGIN UPDATE schedule_revision SET revision=revision+1 WHERE id=1; END;
CREATE TRIGGER slots_match_appointment BEFORE INSERT ON appointment_slots BEGIN
 SELECT CASE WHEN NOT EXISTS(SELECT 1 FROM appointments a WHERE a.id=NEW.appointment_id AND a.professional_id=NEW.professional_id AND a.status NOT IN ('cancelled','no_show') AND NEW.minute*60000>=a.start_at AND NEW.minute*60000<a.busy_until) THEN RAISE(ABORT,'schedule_conflict') END;
END;
CREATE TRIGGER cancel_paid BEFORE UPDATE OF status ON appointments WHEN NEW.status IN ('cancelled','no_show') BEGIN
 SELECT CASE WHEN EXISTS(SELECT 1 FROM payments p WHERE p.appointment_id=NEW.id AND p.voided=0) THEN RAISE(ABORT,'payment_conflict') END;
END;
