import pyttsx3

# Sample daily metrics data
daily_metrics = {
    "CPC": 0.45,
    "CTR": "2.3%",
    "Stock": 120,
    "Anticipated Demand": 150,
    "Additional Costs": "$200",
    "Warnings": ["Low stock for SKU123", "High CPC for campaign A"]
}

def generate_report(metrics):
    report = (
        f"Today's report:\n"
        f"Cost per click: {metrics['CPC']}\n"
        f"Click through rate: {metrics['CTR']}\n"
        f"Current stock: {metrics['Stock']}\n"
        f"Anticipated demand: {metrics['Anticipated Demand']}\n"
        f"Additional costs: {metrics['Additional Costs']}\n"
    )
    if metrics["Warnings"]:
        report += "Warnings: " + "; ".join(metrics["Warnings"])
    else:
        report += "No warnings for today."
    return report

def speak_report(report):
    engine = pyttsx3.init()
    engine.say(report)
    engine.runAndWait()

if __name__ == "__main__":
    report = generate_report(daily_metrics)
    print(report)
    speak_report(report)