from .models import Patient

def create_patient(db, patient, remarks):

    new_patient = Patient(
        full_name=patient.full_name,
        dob=patient.dob,
        email=patient.email,
        glucose=patient.glucose,
        haemoglobin=patient.haemoglobin,
        cholesterol=patient.cholesterol,
        remarks=remarks
    )

    db.add(new_patient)
    db.commit()
    db.refresh(new_patient)

    return new_patient