import os
import re

base_dir = r"c:\Users\hafid\OneDrive\Desktop\PAWPIE\docs\diagrams"
art_dir = r"C:\Users\hafid\.gemini\antigravity\brain\15bb485e-8062-4480-9421-28b95c326236"
diagrams = ["use_case_diagram", "erd_diagram", "flowchart_system"]

for name in diagrams:
    html_path = os.path.join(base_dir, f"{name}.html")
    with open(html_path, "r", encoding="utf-8") as f:
        html = f.read()

    style_match = re.search(r"<style>(.*?)</style>", html, re.DOTALL)
    style = style_match.group(1) if style_match else ""

    svg_start = html.find("<svg")
    svg_end = html.find("</svg>") + 6
    if svg_start != -1 and svg_end != -1:
        svg_content = html[svg_start:svg_end]
        first_gt = svg_content.find(">")
        svg_open = svg_content[:first_gt+1]
        svg_inner = svg_content[first_gt+1:-6]

        # Add background rect to svg so it's not transparent when exported
        # Check viewBox
        vb_match = re.search(r'viewBox="([^"]+)"', svg_open)
        bg_rect = ""
        if vb_match:
            parts = vb_match.group(1).split()
            if len(parts) == 4:
                bg_rect = f'<rect x="{parts[0]}" y="{parts[1]}" width="{parts[2]}" height="{parts[3]}" fill="#FFFDF9" rx="20"/>\n'

        full_svg = (
            f'{svg_open}\n'
            f'<defs>\n<style type="text/css">\n{style}\n</style>\n</defs>\n'
            f'{bg_rect}'
            f'{svg_inner}\n'
            f'</svg>'
        )

        svg_out = os.path.join(base_dir, f"{name}.svg")
        with open(svg_out, "w", encoding="utf-8") as f_out:
            f_out.write(full_svg)

        art_out = os.path.join(art_dir, f"{name}.svg")
        with open(art_out, "w", encoding="utf-8") as f_out:
            f_out.write(full_svg)

        print(f"Generated {name}.svg: {len(full_svg)} bytes")
