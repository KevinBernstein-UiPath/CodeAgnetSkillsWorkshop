from pathlib import Path

from docx import Document
from docx.enum.section import WD_SECTION
from docx.enum.table import WD_ALIGN_VERTICAL, WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor
from PIL import Image, ImageOps


ROOT = Path(__file__).resolve().parents[1]
OUTPUT_DIR = ROOT / "output" / "doc" / "vscode-codex-setup-guide"
ASSET_DIR = OUTPUT_DIR / "assets"
PROCESSED_DIR = ASSET_DIR / "processed"
DOCX_PATH = OUTPUT_DIR / "VS Code + Codex + Python Setup Guide.docx"

COLORS = {
    "orange": "FA4616",
    "orange_dark": "CE340B",
    "teal": "0BA2B3",
    "navy": "182126",
    "muted": "616161",
    "border": "D9D9D9",
    "light": "F6F6F6",
    "callout": "FFF5F1",
    "teal_tint": "EAF8FA",
}

IMAGE_CROPS = {
    "codex-marketplace-page.png": ((80, 60, 860, 690), "codex-marketplace-install.png"),
    "python-marketplace-page.png": ((80, 60, 860, 690), "python-marketplace-install.png"),
    "codex-docs-extension-setup.png": ((180, 55, 1280, 420), "codex-docs-setup.png"),
}


def set_cell_shading(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = tc_pr.find(qn("w:shd"))
    if shd is None:
        shd = OxmlElement("w:shd")
        tc_pr.append(shd)
    shd.set(qn("w:fill"), fill)


def set_cell_border(cell, color=COLORS["border"], size="8"):
    tc_pr = cell._tc.get_or_add_tcPr()
    tc_borders = tc_pr.find(qn("w:tcBorders"))
    if tc_borders is None:
        tc_borders = OxmlElement("w:tcBorders")
        tc_pr.append(tc_borders)
    for edge in ("top", "left", "bottom", "right"):
        tag = qn(f"w:{edge}")
        border = tc_borders.find(tag)
        if border is None:
            border = OxmlElement(f"w:{edge}")
            tc_borders.append(border)
        border.set(qn("w:val"), "single")
        border.set(qn("w:sz"), size)
        border.set(qn("w:space"), "0")
        border.set(qn("w:color"), color)


def set_cell_margins(cell, top=80, start=120, bottom=80, end=120):
    tc_pr = cell._tc.get_or_add_tcPr()
    tc_mar = tc_pr.find(qn("w:tcMar"))
    if tc_mar is None:
        tc_mar = OxmlElement("w:tcMar")
        tc_pr.append(tc_mar)
    for side, value in {"top": top, "start": start, "bottom": bottom, "end": end}.items():
        node = tc_mar.find(qn(f"w:{side}"))
        if node is None:
            node = OxmlElement(f"w:{side}")
            tc_mar.append(node)
        node.set(qn("w:w"), str(value))
        node.set(qn("w:type"), "dxa")


def style_run(run, size, color, bold=False, italic=False, font="Arial"):
    run.font.name = font
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.italic = italic
    run.font.color.rgb = RGBColor.from_string(color)


def style_paragraph(paragraph, space_before=0, space_after=6, line_spacing=1.08):
    fmt = paragraph.paragraph_format
    fmt.space_before = Pt(space_before)
    fmt.space_after = Pt(space_after)
    fmt.line_spacing = line_spacing


def add_text_paragraph(document, text, size=10.5, color=COLORS["navy"], bold=False, italic=False):
    paragraph = document.add_paragraph()
    style_paragraph(paragraph)
    run = paragraph.add_run(text)
    style_run(run, size, color, bold=bold, italic=italic)
    return paragraph


def add_caption(document, text):
    paragraph = document.add_paragraph()
    paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER
    style_paragraph(paragraph, space_before=2, space_after=10, line_spacing=1.0)
    run = paragraph.add_run(text)
    style_run(run, 8.5, COLORS["muted"], italic=True)


def add_heading(document, text, level=1):
    sizes = {1: 19, 2: 14, 3: 11.5}
    paragraph = document.add_paragraph()
    style_paragraph(paragraph, space_before=8 if level == 1 else 6, space_after=4)
    run = paragraph.add_run(text)
    style_run(run, sizes[level], COLORS["navy"], bold=True)
    return paragraph


def add_rule(document, color=COLORS["orange"], width_inches=1.3):
    table = document.add_table(rows=1, cols=1)
    table.alignment = WD_TABLE_ALIGNMENT.LEFT
    table.autofit = False
    cell = table.cell(0, 0)
    cell.width = Inches(width_inches)
    set_cell_shading(cell, color)
    set_cell_border(cell, color=color, size="0")
    set_cell_margins(cell, top=0, start=0, bottom=0, end=0)
    paragraph = cell.paragraphs[0]
    paragraph.paragraph_format.space_after = Pt(0)
    paragraph.paragraph_format.space_before = Pt(0)
    paragraph.add_run("")
    return table


def add_bullet_list(document, items, bullet_color=COLORS["teal"]):
    for item in items:
        paragraph = document.add_paragraph()
        style_paragraph(paragraph, space_before=0, space_after=3)
        bullet = paragraph.add_run("■ ")
        style_run(bullet, 9, bullet_color, bold=True)
        text = paragraph.add_run(item)
        style_run(text, 10.5, COLORS["navy"])


def add_numbered_steps(document, steps):
    for index, step in enumerate(steps, start=1):
        paragraph = document.add_paragraph()
        style_paragraph(paragraph, space_before=0, space_after=4)
        lead = paragraph.add_run(f"{index}. ")
        style_run(lead, 10.5, COLORS["orange"], bold=True)
        text = paragraph.add_run(step)
        style_run(text, 10.5, COLORS["navy"])


def add_callout(document, title, lines, fill=COLORS["callout"]):
    table = document.add_table(rows=1, cols=1)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = True
    cell = table.cell(0, 0)
    set_cell_shading(cell, fill)
    set_cell_border(cell, color=COLORS["orange"], size="10")
    set_cell_margins(cell, top=120, start=140, bottom=100, end=140)
    cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER

    paragraph = cell.paragraphs[0]
    style_paragraph(paragraph, space_before=0, space_after=4)
    run = paragraph.add_run(title)
    style_run(run, 10.5, COLORS["navy"], bold=True)

    for line in lines:
        paragraph = cell.add_paragraph()
        style_paragraph(paragraph, space_before=0, space_after=2)
        lead = paragraph.add_run("• ")
        style_run(lead, 10.5, COLORS["orange"], bold=True)
        text = paragraph.add_run(line)
        style_run(text, 10, COLORS["navy"])

    return table


def add_code_block(document, lines):
    table = document.add_table(rows=1, cols=1)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    cell = table.cell(0, 0)
    set_cell_shading(cell, COLORS["light"])
    set_cell_border(cell, color=COLORS["border"], size="8")
    set_cell_margins(cell, top=100, start=120, bottom=100, end=120)
    paragraph = cell.paragraphs[0]
    style_paragraph(paragraph, space_before=0, space_after=0, line_spacing=1.0)
    for index, line in enumerate(lines):
        run = paragraph.add_run(line)
        style_run(run, 9.5, COLORS["navy"], font="Courier New")
        if index < len(lines) - 1:
            run.add_break()
    return table


def add_two_column_images(document, left_path, right_path, left_caption, right_caption):
    table = document.add_table(rows=2, cols=2)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    widths = [Inches(3.4), Inches(3.4)]
    for col_idx, width in enumerate(widths):
        table.columns[col_idx].width = width

    for col_idx, path in enumerate((left_path, right_path)):
        cell = table.cell(0, col_idx)
        set_cell_border(cell, color=COLORS["border"], size="8")
        set_cell_margins(cell, top=80, start=80, bottom=80, end=80)
        paragraph = cell.paragraphs[0]
        paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER
        run = paragraph.add_run()
        run.add_picture(str(path), width=Inches(3.05))
        cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER

    for col_idx, caption in enumerate((left_caption, right_caption)):
        cell = table.cell(1, col_idx)
        set_cell_border(cell, color=COLORS["border"], size="8")
        set_cell_margins(cell, top=60, start=80, bottom=60, end=80)
        paragraph = cell.paragraphs[0]
        paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER
        style_paragraph(paragraph, space_before=0, space_after=0, line_spacing=1.0)
        run = paragraph.add_run(caption)
        style_run(run, 8.5, COLORS["muted"], italic=True)


def add_single_image(document, image_path, width_inches, caption):
    paragraph = document.add_paragraph()
    paragraph.alignment = WD_ALIGN_PARAGRAPH.CENTER
    style_paragraph(paragraph, space_before=4, space_after=4)
    run = paragraph.add_run()
    run.add_picture(str(image_path), width=Inches(width_inches))
    add_caption(document, caption)


def add_reference_list(document, references):
    for label, url in references:
        paragraph = document.add_paragraph()
        style_paragraph(paragraph, space_before=0, space_after=2)
        lead = paragraph.add_run(f"{label}: ")
        style_run(lead, 9.5, COLORS["navy"], bold=True)
        text = paragraph.add_run(url)
        style_run(text, 9.5, COLORS["muted"])


def prepare_assets():
    PROCESSED_DIR.mkdir(parents=True, exist_ok=True)
    processed = {}
    processed["vscode-download-page.png"] = ASSET_DIR / "vscode-download-page.png"
    processed["chatgpt-desktop-download-section.png"] = ASSET_DIR / "chatgpt-desktop-download-section.png"
    processed["codex-get-started-page.png"] = ASSET_DIR / "codex-get-started-page.png"
    processed["python-downloads-main-page.png"] = ASSET_DIR / "python-downloads-main-page.png"
    processed["python-downloads-windows-page.png"] = ASSET_DIR / "python-downloads-windows-page.png"

    for source_name, (crop_box, output_name) in IMAGE_CROPS.items():
        source_path = ASSET_DIR / source_name
        output_path = PROCESSED_DIR / output_name
        with Image.open(source_path) as image:
            cropped = image.crop(crop_box)
            cropped = ImageOps.expand(cropped, border=2, fill="#D9D9D9")
            cropped.save(output_path)
        processed[source_name] = output_path
    return processed


def configure_document(document):
    section = document.sections[0]
    section.top_margin = Inches(0.55)
    section.bottom_margin = Inches(0.5)
    section.left_margin = Inches(0.65)
    section.right_margin = Inches(0.65)

    styles = document.styles
    normal = styles["Normal"]
    normal.font.name = "Arial"
    normal.font.size = Pt(10.5)


def build_document(processed):
    document = Document()
    configure_document(document)

    add_rule(document)
    title = document.add_paragraph()
    style_paragraph(title, space_before=10, space_after=2)
    title_run = title.add_run("VS Code + Codex Desktop + Python Setup Guide")
    style_run(title_run, 24, COLORS["navy"], bold=True)

    subtitle = document.add_paragraph()
    style_paragraph(subtitle, space_before=0, space_after=10)
    subtitle_run = subtitle.add_run(
        "UiPath Pricing & Licensing workshop setup | practical install path for business power users"
    )
    style_run(subtitle_run, 11.5, COLORS["muted"])

    intro = document.add_paragraph()
    style_paragraph(intro, space_before=0, space_after=4)
    intro_run = intro.add_run(
        "Use this guide to install the Codex desktop app, get a clean VS Code setup, add the Codex extension, and install Python tooling before the workshop."
    )
    style_run(intro_run, 10.5, COLORS["navy"])

    add_bullet_list(
        document,
        [
            "Screenshots were captured on March 9, 2026 from official Microsoft, OpenAI, and Python Software Foundation pages.",
            "This guide is intentionally scoped to macOS and Windows.",
            "Inside VS Code, the extension install flow looks almost the same on macOS and Windows.",
            "This guide stays focused on setup; the workshop covers the workflows and business use cases afterward.",
        ],
    )

    add_callout(
        document,
        "Before you start",
        [
            "You will install the Codex desktop app, VS Code, the Codex extension, and the Python extension.",
            "Use your ChatGPT account to sign into the desktop app, then use the same account inside VS Code for the cleanest setup.",
            "If you plan to run local Python helpers, you also need a supported Python runtime on your machine.",
        ],
    )

    add_callout(
        document,
        "Platform note",
        [
            "This guide covers macOS and Windows only.",
            "As of March 9, 2026, OpenAI's Codex IDE docs still label Windows support in VS Code as experimental.",
            "If Codex does not appear right away in VS Code, restart VS Code once and reopen your workspace.",
        ],
        fill=COLORS["teal_tint"],
    )

    document.add_page_break()

    add_heading(document, "1. Install the Codex desktop app and sign in", level=1)
    add_text_paragraph(
        document,
        "Have every attendee install the desktop app first. That gives you a standalone Codex workspace before you move into the VS Code flow.",
    )
    add_numbered_steps(
        document,
        [
            "Open https://chatgpt.com/download/ and download the desktop app for macOS or Windows.",
            "Run the installer and launch the app.",
            "Open https://chatgpt.com/codex/get-started or open Codex inside the desktop app.",
            "Sign in with your ChatGPT account.",
            "Select a folder or git repository on your computer so Codex has a working directory.",
        ],
    )
    add_two_column_images(
        document,
        processed["chatgpt-desktop-download-section.png"],
        processed["codex-get-started-page.png"],
        "Figure 1. Official ChatGPT desktop download flow for macOS and Windows.",
        "Figure 2. Codex get-started flow: sign in, pick a folder, and start the first task.",
    )
    add_callout(
        document,
        "Use this as the workshop baseline",
        [
            "The desktop app gives every attendee a known-good Codex entry point before editor setup starts.",
            "Keep the same ChatGPT account in desktop and VS Code so sign-in is simpler.",
            "Once you can open Codex and select a folder, move to VS Code.",
        ],
        fill=COLORS["teal_tint"],
    )

    add_heading(document, "2. Install Visual Studio Code", level=1)
    add_text_paragraph(
        document,
        "Visual Studio Code is the editor shell. Get the installer directly from the official VS Code download page.",
    )
    add_numbered_steps(
        document,
        [
            "Open https://code.visualstudio.com/download.",
            "Choose the installer that matches your machine: Apple silicon or Intel on macOS, or User Installer on Windows.",
            "Run the installer, launch VS Code once, and let the editor complete its first-run setup.",
        ],
    )
    add_single_image(
        document,
        processed["vscode-download-page.png"],
        6.7,
        "Figure 3. Official VS Code download page focused on the macOS and Windows installers.",
    )
    add_callout(
        document,
        "Power-user shortcut",
        [
            "If you have Homebrew on macOS, `brew install --cask visual-studio-code` is the fastest path.",
            "You do not need to sign into VS Code sync before installing Codex or Python.",
        ],
    )

    add_heading(document, "3. Install the Codex extension", level=1)
    add_text_paragraph(
        document,
        "Codex is the agent layer inside VS Code. Open the Extensions view with Cmd+Shift+X on macOS or Ctrl+Shift+X on Windows.",
    )
    add_numbered_steps(
        document,
        [
            "Search for `Codex` or `openai.chatgpt` in the Extensions view.",
            "Pick `Codex – OpenAI's coding agent` by OpenAI and click Install.",
            "After installation, sign in with your ChatGPT account when prompted.",
            "If the Codex icon does not appear in the left sidebar immediately, restart VS Code once.",
        ],
    )
    add_two_column_images(
        document,
        processed["codex-docs-extension-setup.png"],
        processed["codex-marketplace-page.png"],
        "Figure 4. OpenAI's IDE docs point to the Marketplace and direct install links.",
        "Figure 5. The official Marketplace listing to look for inside VS Code.",
    )

    add_heading(document, "4. Install the Python extension", level=1)
    add_text_paragraph(
        document,
        "The Python extension is not just for developers. It gives you syntax highlighting, file awareness, and a cleaner path for any small helpers or scripts you create during the workshop.",
    )
    add_numbered_steps(
        document,
        [
            "Stay in Extensions and search for `Python` or `ms-python.python`.",
            "Install `Python` by Microsoft.",
            "If VS Code also offers Pylance or Python Debugger, allow those installs; they are normal companions.",
            "Open any `.py` file once after install so VS Code can activate the Python tooling.",
        ],
    )
    add_single_image(
        document,
        processed["python-marketplace-page.png"],
        6.7,
        "Figure 6. Install the Microsoft Python extension from the VS Code marketplace.",
    )

    add_callout(
        document,
        "Important distinction",
        [
            "The Python extension is editor support, not the Python runtime itself.",
            "Microsoft's marketplace quick start still says to install a supported Python version on your system before you expect local scripts to run.",
            "The same quick start notes that the system Python on macOS is not the supported path.",
        ],
        fill=COLORS["teal_tint"],
    )

    add_heading(document, "5. Install Python itself if you plan to run local helpers", level=1)
    add_text_paragraph(
        document,
        "The Python extension helps VS Code understand Python files, but it does not install Python itself. Only do this section if you expect to run local `.py` files, helper scripts, or command-line Python checks during or after the workshop.",
    )
    add_heading(document, "macOS", level=2)
    add_numbered_steps(
        document,
        [
            "If you have Homebrew, run `brew install python3`.",
            "If you want the installer path, open https://www.python.org/downloads/ and use the current macOS download button.",
            "After installation, open Terminal and run `python3 --version`.",
        ],
    )
    add_heading(document, "Windows", level=2)
    add_numbered_steps(
        document,
        [
            "Open https://www.python.org/downloads/windows/.",
            "Choose the current Python 3 release. For most users, use the 64-bit Windows installer.",
            "After installation, open PowerShell or Command Prompt and run `py -3 --version`.",
            "Reopen VS Code and run `Python: Select Interpreter` from the Command Palette, then pick the installed version.",
        ],
    )
    add_two_column_images(
        document,
        processed["python-downloads-main-page.png"],
        processed["python-downloads-windows-page.png"],
        "Figure 7. Official Python downloads page showing the current macOS installer.",
        "Figure 8. Python's Windows releases page showing the current installer choices.",
    )
    add_callout(
        document,
        "What success looks like",
        [
            "On macOS, `python3 --version` returns an installed version.",
            "On Windows, `py -3 --version` returns an installed version.",
            "Inside VS Code, `Python: Select Interpreter` shows the new interpreter.",
        ],
    )

    add_heading(document, "6. Verify your setup", level=1)
    add_bullet_list(
        document,
        [
            "The Codex desktop app opens and you can reach a signed-in Codex workspace.",
            "VS Code opens without errors.",
            "The Codex icon is visible in the left sidebar.",
            "Extensions shows both `openai.chatgpt` and `ms-python.python` as installed.",
            "Opening a `.py` file switches VS Code into Python language mode.",
            "If you installed a Python runtime, the status bar lets you select an interpreter.",
        ],
        bullet_color=COLORS["orange"],
    )

    add_code_block(
        document,
        [
            "code --install-extension openai.chatgpt",
            "code --install-extension ms-python.python",
            "python3 --version   # macOS",
            "py -3 --version     # Windows",
        ],
    )
    add_caption(
        document,
        "Power-user fast path. These commands assume VS Code is already installed and the `code` CLI is available.",
    )

    add_heading(document, "Troubleshooting", level=2)
    trouble_table = document.add_table(rows=1, cols=2)
    trouble_table.alignment = WD_TABLE_ALIGNMENT.CENTER
    trouble_table.autofit = False
    trouble_table.columns[0].width = Inches(2.2)
    trouble_table.columns[1].width = Inches(4.7)
    headers = [("Issue", "Action"),]
    rows = [
        ("No Codex icon", "Restart VS Code, then reopen Extensions and confirm the publisher is OpenAI."),
        ("Codex desktop sign-in loop", "Close the desktop app completely, reopen it, and return to https://chatgpt.com/codex/get-started."),
        ("Python file has no run or lint options", "Install a supported Python runtime, then run `Python: Select Interpreter` from the Command Palette."),
        ("Need the fastest macOS path", "Use `brew install --cask visual-studio-code` and `brew install python3` if Homebrew is already on your machine."),
    ]
    for col_idx, header in enumerate(headers[0]):
        cell = trouble_table.cell(0, col_idx)
        set_cell_shading(cell, COLORS["orange"])
        set_cell_border(cell, color=COLORS["orange_dark"], size="10")
        set_cell_margins(cell)
        paragraph = cell.paragraphs[0]
        style_paragraph(paragraph, space_before=0, space_after=0)
        run = paragraph.add_run(header)
        style_run(run, 10, "FFFFFF", bold=True)

    for issue, action in rows:
        row = trouble_table.add_row()
        left = row.cells[0]
        right = row.cells[1]
        for cell in (left, right):
            set_cell_border(cell, color=COLORS["border"], size="8")
            set_cell_margins(cell)
            cell.vertical_alignment = WD_ALIGN_VERTICAL.TOP
        set_cell_shading(left, COLORS["light"])
        p_issue = left.paragraphs[0]
        style_paragraph(p_issue, space_before=0, space_after=0)
        r_issue = p_issue.add_run(issue)
        style_run(r_issue, 9.5, COLORS["navy"], bold=True)

        p_action = right.paragraphs[0]
        style_paragraph(p_action, space_before=0, space_after=0)
        r_action = p_action.add_run(action)
        style_run(r_action, 9.5, COLORS["navy"])

    add_heading(document, "Sources", level=2)
    add_reference_list(
        document,
        [
            ("OpenAI Codex IDE docs", "https://developers.openai.com/codex/ide/#extension-setup"),
            ("OpenAI Codex get started", "https://chatgpt.com/codex/get-started"),
            ("ChatGPT desktop app download", "https://chatgpt.com/download/"),
            ("Visual Studio Code download", "https://code.visualstudio.com/download"),
            ("Codex VS Code marketplace listing", "https://marketplace.visualstudio.com/items?itemName=openai.chatgpt"),
            ("Python VS Code marketplace listing", "https://marketplace.visualstudio.com/items?itemName=ms-python.python"),
            ("VS Code Python prerequisites", "https://code.visualstudio.com/docs/python/python-tutorial#_prerequisites"),
            ("Python downloads", "https://www.python.org/downloads/"),
            ("Python for Windows downloads", "https://www.python.org/downloads/windows/"),
        ],
    )

    return document


def main():
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    processed = prepare_assets()
    document = build_document(processed)
    document.save(DOCX_PATH)
    print(DOCX_PATH)


if __name__ == "__main__":
    main()
