from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
from sklearn.tree import DecisionTreeClassifier

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------------------------------
# ✨ THIS IS THE NEW DATA SCIENCE PART ✨
# Instead of typing data, we tell Pandas to read our CSV file!
df = pd.read_csv("students.csv")

# We tell the model to look at the columns from the CSV file
X = df[["attendance_percentage", "failed_assignments"]]
y = df["is_at_risk"]
# -----------------------------------------------------

model = DecisionTreeClassifier()
model.fit(X, y)

class StudentData(BaseModel):
    attendance: float
    failed_count: int

@app.post("/api/predict")
def predict_students_risk(students: StudentData):
    new_students_data = [[students.attendance, students.failed_count]]
    prediction = model.predict(new_students_data)[0]

    if prediction == 1:
        result = "high risk - Early Intervention Required"
    else:
        result = "Safe - performing well"
    return {
        "attendance_received": students.attendance,
        "prediction": result
    }
            
            