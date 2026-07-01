import json
from pathlib import Path
from datetime import datetime

DATA_FILE = Path("data/candidates.json")
REPORT_FILE = Path("reports/progress_report.txt")

def load_data():
    try:
        with open(DATA_FILE, "r") as file:
            return json.load(file)
    except FileNotFoundError:
        print("Data file missing. Starting with empty data.")
        return []
    except json.JSONDecodeError:
        print("Invalid JSON data.")
        return []

def calculate_percentage(candidate):
    assessments = candidate.get("assessments", [])
    if not assessments:
        return 0

    completed = sum(1 for item in assessments if item.get("status") == "completed")
    return round((completed / len(assessments)) * 100, 2)

def display_summary(candidates):
    print("\n===== Candidate Progress Summary =====")

    for candidate in candidates:
        name = candidate.get("name", "Unknown Candidate")
        percentage = calculate_percentage(candidate)

        print(f"Name: {name}")
        print(f"Completed: {percentage}%")
        print("-" * 35)

def export_report(candidates):
    Path("reports").mkdir(exist_ok=True)

    with open(REPORT_FILE, "w") as file:
        file.write("Candidate Progress Report\n")
        file.write("=" * 30 + "\n")
        file.write(f"Generated: {datetime.now()}\n\n")

        for candidate in candidates:
            file.write(f"Candidate: {candidate.get('name','Unknown')}\n")
            file.write(f"Progress: {calculate_percentage(candidate)}%\n")
            file.write("Assessments:\n")

            for assessment in candidate.get("assessments", []):
                file.write(
                    f" - {assessment.get('title','Unknown')} : {assessment.get('status','missing')}\n"
                )

            file.write("\n")

    print("Report exported successfully.")

def main():
    candidates = load_data()

    display_summary(candidates)

    choice = input("\nExport report? (yes/no): ")

    if choice.lower() == "yes":
        export_report(candidates)

if __name__ == "__main__":
    main()