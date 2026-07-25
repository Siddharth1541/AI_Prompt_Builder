# pyrefly: ignore [missing-import]
import os
from flask import Flask, render_template, request, jsonify

# Load environment variables manually from .env file
if os.path.exists('.env'):
    with open('.env') as f:
        for line in f:
            line = line.strip()
            if line and not line.startswith('#'):
                if '=' in line:
                    key, val = line.split('=', 1)
                    os.environ[key.strip()] = val.strip()

app = Flask(__name__)
app.secret_key = os.environ.get('SECRET_KEY', 'default-dev-key')

# Route to serve the main frontend page
@app.route('/')
def index():
    # Reload environment variables manually from .env file on each page load
    if os.path.exists('.env'):
        with open('.env') as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith('#'):
                    if '=' in line:
                        key, val = line.split('=', 1)
                        os.environ[key.strip()] = val.strip()

    return render_template(
        'index.html',
        website_title=os.environ.get('WEBSITE_TITLE', 'AI Prompt Generator'),
        logo_short_text=os.environ.get('LOGO_SHORT_TEXT', 'AI'),
        logo_main_text=os.environ.get('LOGO_MAIN_TEXT', 'BuildAI'),
        logo_sub_text=os.environ.get('LOGO_SUB_TEXT', 'Prompt'),
        hero_title=os.environ.get('HERO_TITLE', 'Build Your <span class="gradient-text">AI Website Prompt</span>'),
        hero_subtitle=os.environ.get('HERO_SUBTITLE', 'Describe your dream website step by step. Get a detailed, ready-to-use prompt for any AI tool.'),
        footer_text=os.environ.get('FOOTER_TEXT', 'PromptCraft. Structured prompting framework.')
    )

# API route to generate a formatted prompt from the JSON payload
@app.route('/api/generate', methods=['POST'])
def generate_prompt():
    """
    Receives a JSON payload representing the wizard state and returns
    a formatted, professional, copyable Markdown prompt string.
    """
    try:
        data = request.json or {}
        
        # We define a standard sequence for prompt blocks to ensure structured output.
        # This order follows prompt engineering best practices.
        prompt_sections = []
        
        # 1. Persona/Role
        prompt_sections.append(
            "Role & Persona:\n"
            "Act as a professional frontend web designer and senior UI developer. "
            "Your objective is to design and develop the complete source code for a modern, responsive website."
        )
        
        # 2. Website Type
        website_type = data.get('website_type', '').strip()
        if website_type:
            prompt_sections.append(f"Website Type:\nThe website is a '{website_type}' application.")
            
        # 3. Design Style
        design_style = data.get('design_style', '').strip()
        if design_style:
            prompt_sections.append(f"Visual Theme & Design Style:\nAdopt a clean '{design_style}' design aesthetic.")
            
        # 4. Color Scheme
        color_scheme = data.get('color_scheme', '').strip()
        if color_scheme:
            if color_scheme == 'Custom Brand Palette':
                custom_colors = data.get('custom_colors', {})
                color_details = (
                    f"Color Scheme / Palette (Custom Brand Colors):\n"
                    f"  - Primary Color: {custom_colors.get('primary', '#2a7d6e')}\n"
                    f"  - Accent Color: {custom_colors.get('accent', '#b8885a')}\n"
                    f"  - Background Color: {custom_colors.get('background', '#ffffff')}\n"
                    f"  - Text Color: {custom_colors.get('text', '#1e1e1e')}\n"
                    f"  - Secondary Color: {custom_colors.get('secondary', '#f5f5f3')}"
                )
                prompt_sections.append(color_details)
            else:
                prompt_sections.append(f"Color Scheme / Palette:\nUse the '{color_scheme}' palette for all UI backgrounds, text, and active states.")
            
        # 5. Layout Preferences
        layout = data.get('layout')
        if layout:
            if isinstance(layout, list):
                layout_str = ", ".join(layout)
            else:
                layout_str = str(layout).strip()
            if layout_str:
                prompt_sections.append(f"Layout Preferences:\nIncorporate the following layout components: {layout_str}.")

        # 6. Content Details (nested object)
        content_details = data.get('content_details', {})
        if isinstance(content_details, dict) and content_details:
            details_list = []
            
            web_name = content_details.get('website_name', '').strip()
            if web_name:
                details_list.append(f"- **Website/Business Name**: {web_name}")
                
            tagline = content_details.get('tagline', '').strip()
            if tagline:
                details_list.append(f"- **Tagline**: {tagline}")
                
            description = content_details.get('description', '').strip()
            if description:
                details_list.append(f"- **Brief Description**: {description}")
                
            tone = content_details.get('tone')
            if tone:
                if isinstance(tone, list):
                    tone_str = ", ".join(tone)
                else:
                    tone_str = str(tone).strip()
                if tone_str:
                    details_list.append(f"- **Tone/Voice**: {tone_str}")
                    
            pages = content_details.get('pages', '').strip()
            if pages:
                details_list.append(f"- **Number of Pages**: {pages}")
                
            sections = content_details.get('sections', '').strip()
            if sections:
                details_list.append(f"- **Specific Sections to Include**: {sections}")

            if details_list:
                details_block = "\n".join(details_list)
                prompt_sections.append(f"Content & Brand Details:\n{details_block}")
                
        # 7. Features & Tech Stack
        features_tech = data.get('features_tech')
        if features_tech:
            if isinstance(features_tech, list):
                tech_str = ", ".join(features_tech)
            else:
                tech_str = str(features_tech).strip()
            if tech_str:
                prompt_sections.append(f"Key Features & Technology Stack:\nInclude these features and technical components: {tech_str}.")

        # 8. Handling dynamic/new custom fields (Extensibility)
        standard_keys = {'website_type', 'design_style', 'color_scheme', 'layout', 'content_details', 'features_tech', 'final_output', 'custom_colors'}
        custom_sections = []
        for key, value in data.items():
            if key not in standard_keys and value:
                title = key.replace('_', ' ').replace('-', ' ').title()
                if isinstance(value, list):
                    val_str = ", ".join(value)
                else:
                    val_str = str(value).strip()
                if val_str:
                    custom_sections.append(f"{title}:\n{val_str}")
                    
        if custom_sections:
            prompt_sections.extend(custom_sections)

        # 9. General Instructions for Output
        prompt_sections.append(
            "Instructions for Code Generation:\n"
            "1. Output a single-file solution or organized HTML, CSS (Tailwind CSS if specified), and Javascript.\n"
            "2. Make sure the styling matches the chosen design style, color scheme, and layout preferences.\n"
            "3. Ensure the design is mobile-first, responsive, and includes hover/active micro-interactions.\n"
            "4. Add code comments explaining key layout sections."
        )

        # Assemble the prompt with clean spacing and block dividers
        if len(prompt_sections) <= 2:  # Only Role & Instructions
            return jsonify({'prompt': 'No details were provided. Please select options in the wizard.'}), 400

        formatted_prompt = "\n\n".join(prompt_sections)
        
        return jsonify({
            'success': True,
            'prompt': formatted_prompt
        })


        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

if __name__ == '__main__':
    # Running Flask app based on config in .env file
    host = os.environ.get('HOST', '127.0.0.1')
    port = int(os.environ.get('PORT', 5000))
    debug = os.environ.get('FLASK_DEBUG', 'True').lower() in ('true', '1', 't')
    
    app.run(debug=debug, host=host, port=port)
