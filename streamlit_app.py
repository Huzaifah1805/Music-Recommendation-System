import streamlit as st
import streamlit.components.v1 as components
import os

# Set page config to match the Harmonix ML premium dark mode aesthetics
st.set_page_config(
    page_title="Harmonix ML - Music Recommendation Engine",
    page_icon="🎵",
    layout="wide",
    initial_sidebar_state="collapsed"
)

# Custom CSS to inject to maximize vertical screen space and remove default margin paddings
st.markdown("""
    <style>
    #MainMenu {visibility: hidden;}
    footer {visibility: hidden;}
    header {visibility: hidden;}
    .block-container {
        padding-top: 0.5rem;
        padding-bottom: 0rem;
        padding-left: 0.5rem;
        padding-right: 0.5rem;
        max-width: 100% !important;
    }
    iframe {
        border-radius: 12px;
        border: 1px solid rgba(255, 255, 255, 0.08);
        background: #020813;
    }
    </style>
""", unsafe_allow_html=True)

# Helper function to read file content relative to the script directory
def read_file(filename):
    current_dir = os.path.dirname(os.path.abspath(__file__))
    filepath = os.path.join(current_dir, filename)
    if os.path.exists(filepath):
        with open(filepath, "r", encoding="utf-8") as f:
            return f.read()
    return ""

# Read modular HTML/CSS/JS files
html_content = read_file("index.html")
css_content = read_file("styles.css")
data_js = read_file("data.js")
ml_engine_js = read_file("ml-engine.js")
visualizer_js = read_file("visualizer.js")
app_js = read_file("app.js")

# Compile them into a single self-contained document to ensure compatibility on hosting environments
compiled_html = html_content
if css_content:
    compiled_html = compiled_html.replace(
        '<link rel="stylesheet" href="styles.css">',
        f'<style>{css_content}</style>'
    )
if data_js:
    compiled_html = compiled_html.replace(
        '<script src="data.js"></script>',
        f'<script>{data_js}</script>'
    )
if ml_engine_js:
    compiled_html = compiled_html.replace(
        '<script src="ml-engine.js"></script>',
        f'<script>{ml_engine_js}</script>'
    )
if visualizer_js:
    compiled_html = compiled_html.replace(
        '<script src="visualizer.js"></script>',
        f'<script>{visualizer_js}</script>'
    )
if app_js:
    compiled_html = compiled_html.replace(
        '<script src="app.js"></script>',
        f'<script>{app_js}</script>'
    )

# Render compiled HTML page using Streamlit Components
components.html(compiled_html, height=950, scrolling=True)
