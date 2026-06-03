def predict_health(data):

    if data.glucose > 140:
        return "High Diabetes Risk"

    elif data.cholesterol > 200:
        return "Heart Disease Risk"

    elif data.haemoglobin < 11:
        return "Possible Anemia"

    else:
        return "Healthy"