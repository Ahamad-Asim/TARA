
import streamlit as st
import pandas as pd
import datetime

st.set_page_config(page_title="Privatised AI Assistant Dashboard", layout="wide")

# Sidebar for navigation
st.sidebar.title("AI Assistant Menu")
menu = st.sidebar.radio(
    "Go to",
    ("Dashboard", "API Connections", "Ad Generator", "Budget Allocation", "Dayparting")
)

# Dummy data for demonstration
def get_dummy_sales_data():
    now = datetime.datetime.now()
    data = {
        "Time": [now - datetime.timedelta(minutes=30*i) for i in range(48)],
        "Sales": [100 + i*2 for i in range(48)],
        "SKU": ["SKU" + str(i%5+1) for i in range(48)],
        "Region": ["City" if i%2==0 else "Rural" for i in range(48)],
        "Ad Type": [ ["Search", "Browse", "Display", "Recommendation"][i%4] for i in range(48) ]
    }
    return pd.DataFrame(data)

# Dashboard Page
if menu == "Dashboard":
    st.title("Privatised AI Assistant Dashboard")
    st.markdown("#### Real-time E-Commerce Sales & Marketing Overview (updates every 30 mins)")

    sales_data = get_dummy_sales_data()
    st.line_chart(sales_data.set_index("Time")["Sales"])

    st.markdown("##### SKU Inventory Snapshot")
    sku_inventory = sales_data.groupby("SKU")["Sales"].sum().reset_index()
    st.bar_chart(sku_inventory.set_index("SKU"))

    st.markdown("##### Regional Performance")
    region_perf = sales_data.groupby("Region")["Sales"].sum().reset_index()
    st.bar_chart(region_perf.set_index("Region"))

    st.markdown("##### Ad Type Performance")
    ad_perf = sales_data.groupby("Ad Type")["Sales"].sum().reset_index()
    st.bar_chart(ad_perf.set_index("Ad Type"))

    st.info("Next data refresh in 30 minutes.")

# Placeholder for API Connections
elif menu == "API Connections":
    st.title("Connect Your Data Sources")
    st.markdown("Integrate your e-commerce, ad, and inventory APIs here. (Coming soon)")

# Placeholder for Ad Generator
elif menu == "Ad Generator":
    st.title("Automated Ad Generator")
    st.markdown("Generate image and text ads automatically based on your SKUs and performance data. (Coming soon)")

# Placeholder for Budget Allocation
elif menu == "Budget Allocation":
    st.title("Automated Budget Allocation")
    st.markdown("AI-driven budget allocation for optimal ad spend across channels and regions. (Coming soon)")

# Placeholder for Dayparting
elif menu == "Dayparting":
    st.title("Dayparting Strategy")
    st.markdown("Automate ad scheduling for breakfast, lunch, snacks, and dinner time slots. (Coming soon)")

# Footer
st.markdown("---")
st.caption("Privatised AI Assistant © 2024 | Updates every 30 minutes | User-friendly for managers & trainees")

