from docx import Document
from docx.enum.section import WD_SECTION
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor


OUT = "public/Raihanul_Islam_AI_Augmented_Resume.docx"

BLUE = RGBColor(46, 116, 181)
DARK_BLUE = RGBColor(31, 77, 120)
INK = RGBColor(11, 37, 69)
MUTED = RGBColor(85, 85, 85)
LIGHT_BLUE_GRAY = "E8EEF5"
LIGHT_GRAY = "F4F6F9"
BORDER = "D7DBE2"
WHITE = "FFFFFF"

CONTENT_WIDTH_DXA = 9360
TABLE_INDENT_DXA = 120
CELL_MARGIN = {"top": 80, "bottom": 80, "start": 120, "end": 120}


def set_run_font(run, name="Calibri", size=None, color=None, bold=None, italic=None):
    run.font.name = name
    run._element.rPr.rFonts.set(qn("w:ascii"), name)
    run._element.rPr.rFonts.set(qn("w:hAnsi"), name)
    if size is not None:
        run.font.size = Pt(size)
    if color is not None:
        run.font.color.rgb = color
    if bold is not None:
        run.bold = bold
    if italic is not None:
        run.italic = italic


def style_paragraph(paragraph, before=0, after=6, line=1.25, align=None):
    paragraph.paragraph_format.space_before = Pt(before)
    paragraph.paragraph_format.space_after = Pt(after)
    paragraph.paragraph_format.line_spacing = line
    if align is not None:
        paragraph.alignment = align


def add_para(doc_or_cell, text="", style=None, before=0, after=6, line=1.25, size=11, color=None, bold=False, italic=False):
    p = doc_or_cell.add_paragraph(style=style)
    style_paragraph(p, before=before, after=after, line=line)
    if text:
        run = p.add_run(text)
        set_run_font(run, size=size, color=color, bold=bold, italic=italic)
    return p


def add_heading(doc, text, level=1):
    style = f"Heading {level}"
    p = doc.add_paragraph(style=style)
    if level == 1:
        style_paragraph(p, before=18, after=10, line=1.25)
    elif level == 2:
        style_paragraph(p, before=14, after=7, line=1.25)
    else:
        style_paragraph(p, before=10, after=5, line=1.25)
    p.add_run(text)
    return p


def add_bullet(doc_or_cell, text, after=4):
    p = doc_or_cell.add_paragraph(style="List Bullet")
    style_paragraph(p, before=0, after=after, line=1.25)
    p.paragraph_format.left_indent = Inches(0.375)
    p.paragraph_format.first_line_indent = Inches(-0.188)
    run = p.add_run(f" {text}")
    set_run_font(run, size=10.5)
    return p


def set_cell_shading(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = tc_pr.find(qn("w:shd"))
    if shd is None:
        shd = OxmlElement("w:shd")
        tc_pr.append(shd)
    shd.set(qn("w:fill"), fill)


def set_cell_margins(cell):
    tc_pr = cell._tc.get_or_add_tcPr()
    tc_mar = tc_pr.first_child_found_in("w:tcMar")
    if tc_mar is None:
        tc_mar = OxmlElement("w:tcMar")
        tc_pr.append(tc_mar)
    for margin, value in CELL_MARGIN.items():
        node = tc_mar.find(qn(f"w:{margin}"))
        if node is None:
            node = OxmlElement(f"w:{margin}")
            tc_mar.append(node)
        node.set(qn("w:w"), str(value))
        node.set(qn("w:type"), "dxa")


def set_table_geometry(table, widths, indent=TABLE_INDENT_DXA, width=CONTENT_WIDTH_DXA):
    table.alignment = WD_TABLE_ALIGNMENT.LEFT
    table.autofit = False
    tbl = table._tbl
    tbl_pr = tbl.tblPr

    tbl_w = tbl_pr.find(qn("w:tblW"))
    if tbl_w is None:
        tbl_w = OxmlElement("w:tblW")
        tbl_pr.append(tbl_w)
    tbl_w.set(qn("w:w"), str(width))
    tbl_w.set(qn("w:type"), "dxa")

    tbl_ind = tbl_pr.find(qn("w:tblInd"))
    if tbl_ind is None:
        tbl_ind = OxmlElement("w:tblInd")
        tbl_pr.append(tbl_ind)
    tbl_ind.set(qn("w:w"), str(indent))
    tbl_ind.set(qn("w:type"), "dxa")

    borders = tbl_pr.find(qn("w:tblBorders"))
    if borders is None:
        borders = OxmlElement("w:tblBorders")
        tbl_pr.append(borders)
    for edge in ["top", "left", "bottom", "right", "insideH", "insideV"]:
        node = borders.find(qn(f"w:{edge}"))
        if node is None:
            node = OxmlElement(f"w:{edge}")
            borders.append(node)
        node.set(qn("w:val"), "single")
        node.set(qn("w:sz"), "4")
        node.set(qn("w:space"), "0")
        node.set(qn("w:color"), BORDER)

    grid = tbl.tblGrid
    if grid is None:
        grid = OxmlElement("w:tblGrid")
        tbl.insert(0, grid)
    for child in list(grid):
        grid.remove(child)
    for w in widths:
        col = OxmlElement("w:gridCol")
        col.set(qn("w:w"), str(w))
        grid.append(col)

    for row in table.rows:
        for idx, cell in enumerate(row.cells):
            cell.width = Inches(widths[idx] / 1440)
            cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
            set_cell_margins(cell)
            tc_pr = cell._tc.get_or_add_tcPr()
            tc_w = tc_pr.find(qn("w:tcW"))
            if tc_w is None:
                tc_w = OxmlElement("w:tcW")
                tc_pr.append(tc_w)
            tc_w.set(qn("w:w"), str(widths[idx]))
            tc_w.set(qn("w:type"), "dxa")


def set_styles(doc):
    normal = doc.styles["Normal"]
    normal.font.name = "Calibri"
    normal._element.rPr.rFonts.set(qn("w:ascii"), "Calibri")
    normal._element.rPr.rFonts.set(qn("w:hAnsi"), "Calibri")
    normal.font.size = Pt(11)
    normal.paragraph_format.space_before = Pt(0)
    normal.paragraph_format.space_after = Pt(6)
    normal.paragraph_format.line_spacing = 1.25

    for level, size, color, before, after in [
        (1, 16, BLUE, 18, 10),
        (2, 13, BLUE, 14, 7),
        (3, 12, DARK_BLUE, 10, 5),
    ]:
        style = doc.styles[f"Heading {level}"]
        style.font.name = "Calibri"
        style._element.rPr.rFonts.set(qn("w:ascii"), "Calibri")
        style._element.rPr.rFonts.set(qn("w:hAnsi"), "Calibri")
        style.font.size = Pt(size)
        style.font.bold = True
        style.font.color.rgb = color
        style.paragraph_format.space_before = Pt(before)
        style.paragraph_format.space_after = Pt(after)
        style.paragraph_format.line_spacing = 1.25

    bullet = doc.styles["List Bullet"]
    bullet.font.name = "Calibri"
    bullet._element.rPr.rFonts.set(qn("w:ascii"), "Calibri")
    bullet._element.rPr.rFonts.set(qn("w:hAnsi"), "Calibri")
    bullet.font.size = Pt(10.5)
    bullet.paragraph_format.space_before = Pt(0)
    bullet.paragraph_format.space_after = Pt(4)
    bullet.paragraph_format.line_spacing = 1.25
    bullet.paragraph_format.left_indent = Inches(0.375)
    bullet.paragraph_format.first_line_indent = Inches(-0.188)


def add_header(doc):
    p = doc.add_paragraph()
    style_paragraph(p, before=0, after=2, line=1.15, align=WD_ALIGN_PARAGRAPH.CENTER)
    r = p.add_run("Md Raihanul Islam")
    set_run_font(r, size=24, color=INK, bold=True)

    p = doc.add_paragraph()
    style_paragraph(p, before=0, after=4, line=1.15, align=WD_ALIGN_PARAGRAPH.CENTER)
    r = p.add_run("AI-Augmented Software Developer | AI-Augmented Test Engineer | AI-Augmented DevOps Engineer")
    set_run_font(r, size=11.5, color=DARK_BLUE, bold=True)

    p = doc.add_paragraph()
    style_paragraph(p, before=0, after=10, line=1.15, align=WD_ALIGN_PARAGRAPH.CENTER)
    r = p.add_run("Dhaka/Narayanganj, Bangladesh | mdraihanulislam716@gmail.com | +880 1780034452 | mdraihan.netlify.app | linkedin.com/in/mdraihanulislam | github.com/mdraihan34988")
    set_run_font(r, size=9.5, color=MUTED)


def add_signal_table(doc):
    table = doc.add_table(rows=2, cols=3)
    set_table_geometry(table, [3120, 3120, 3120])
    headers = [
        "AI-Augmented Software Developer",
        "AI-Augmented Test Engineer",
        "AI-Augmented DevOps Engineer",
    ]
    bodies = [
        "Production web, mobile, backend, and Firebase systems using React, Next.js, Laravel, Spring Boot, Swift, Kotlin, React Native / Expo, Claude Code, Codex, Cursor, Goose, Minimax, and OpenCode.",
        "Automated verification with Playwright, Maestro, k6, PHPUnit, Node test suites, Swagger/OpenAPI checks, API workflows, fixture validation, and evidence-driven QA gates.",
        "Cloud-native operations with Kubernetes, Vultr VKE, Terraform, FluxCD/GitOps, Cloudflare, Vault / External Secrets, Velero, Prometheus, Grafana, Loki, Trivy, Kyverno, Claude, Codex, and K8sGPT.",
    ]
    for i, text in enumerate(headers):
        cell = table.cell(0, i)
        set_cell_shading(cell, LIGHT_BLUE_GRAY)
        p = cell.paragraphs[0]
        style_paragraph(p, before=0, after=0, line=1.15, align=WD_ALIGN_PARAGRAPH.CENTER)
        r = p.add_run(text)
        set_run_font(r, size=10.5, color=INK, bold=True)
    for i, text in enumerate(bodies):
        cell = table.cell(1, i)
        set_cell_shading(cell, WHITE)
        p = cell.paragraphs[0]
        style_paragraph(p, before=0, after=0, line=1.15)
        r = p.add_run(text)
        set_run_font(r, size=9.5, color=None)
    doc.add_paragraph()


def add_label_detail_table(doc, rows):
    table = doc.add_table(rows=len(rows), cols=2)
    set_table_geometry(table, [1900, CONTENT_WIDTH_DXA - 1900])
    for row_idx, (label, detail) in enumerate(rows):
        left = table.cell(row_idx, 0)
        right = table.cell(row_idx, 1)
        set_cell_shading(left, LIGHT_GRAY)
        for cell in [left, right]:
            p = cell.paragraphs[0]
            style_paragraph(p, before=0, after=0, line=1.15)
        set_run_font(left.paragraphs[0].add_run(label), size=10, color=INK, bold=True)
        set_run_font(right.paragraphs[0].add_run(detail), size=10)
    doc.add_paragraph()


def build_doc():
    doc = Document()
    doc.core_properties.title = "Md Raihanul Islam - AI-Augmented Resume"
    doc.core_properties.author = "Md Raihanul Islam"

    section = doc.sections[0]
    section.page_width = Inches(8.5)
    section.page_height = Inches(11)
    section.top_margin = Inches(1)
    section.bottom_margin = Inches(1)
    section.left_margin = Inches(1)
    section.right_margin = Inches(1)
    section.header_distance = Inches(0.492)
    section.footer_distance = Inches(0.492)

    set_styles(doc)
    add_header(doc)

    add_signal_table(doc)

    add_heading(doc, "Professional Summary", 1)
    add_para(
        doc,
        "AI-augmented Software Developer, Test Engineer, and DevOps Engineer with 5+ years of experience building scalable SaaS, healthcare, eCommerce, CRM, LMS, workforce, and payment-enabled platforms. Currently Lead Software Engineer at Line Reflection LTD and Senior Software Engineer (Remote) at Nomadiccare, Australia. Recent work combines production feature delivery with AI-assisted architecture, test automation, load testing, cloud migration, observability, and infrastructure operations.",
        after=8,
    )

    add_heading(doc, "Recent Impact Snapshot", 1)
    add_label_detail_table(
        doc,
        [
            ("JobReady / JRV", "Led AWS EKS to Vultr VKE migration for a workforce SaaS platform serving 270,000+ learners; achieved 93.5% cloud cost reduction (~$37,260/year saved) using Terraform, FluxCD/GitOps, Cloudflare, Vault/External Secrets, Velero, Prometheus, Grafana, Loki, Trivy, Kyverno, Claude, Codex, and K8sGPT."),
            ("JR-Ops", "Built k6 authenticated learner load-test packages, strict run wrappers, fixture validation, telemetry gates, and capacity/stress/cliff investigation evidence for Moodle/JobReady."),
            ("Nomadiccare", "Delivered healthcare web, iOS, Android, and Firebase Cloud Functions work using React, Swift, Kotlin, Node.js, Stripe, Twilio, Google Drive, HealthEngine, Claude Code, Playwright, Maestro, and Firebase/GitHub Actions deployment workflows."),
            ("NBR", "Built Expo/React Native app and Laravel 13 admin/API backend with MySQL, Swagger/OpenAPI, Docker, RBAC, offline sync, PHPUnit, and Node tests. Links: https://fieldmonitor.ferixinfotech.com/ and /operator."),
            ("Rickshaw Hunt", "Built bilingual English/Bangla QR scavenger hunt PWA for US Embassy Dhaka with React 18, TypeScript, Vite, Tailwind, shadcn/ui, PostgreSQL RLS, Edge Functions, realtime chat, award logic, RBAC admin, and Playwright E2E. Live: https://freedom250treasurehunt.com/."),
            ("epharma", "Developed Laravel 8 / React pharmacy commerce workflows with MySQL, Bootstrap, Laravel Scout/Meilisearch, Pathao courier, barcode/PDF/export tooling, UCB/Nagad/Bkash payments, and PHPUnit coverage."),
        ],
    )

    add_heading(doc, "Professional Experience", 1)
    add_heading(doc, "Lead Software Engineer - Line Reflection LTD | June 2024 - Present", 2)
    for item in [
        "Lead solution architecture, full-stack development, code review, technical planning, and delivery coordination across SaaS, healthcare, eCommerce, CRM, LMS, finance, workforce, and payment platforms.",
        "Build production systems using Node.js, Laravel, Spring Boot, ASP.NET Core, React.js, Next.js, Angular, NestJS, MySQL, MSSQL, PostgreSQL, Firebase, Docker, cloud deployment, and CI/CD workflows.",
        "Lead AI-augmented DevOps for CodersTrust JobReady/JRV: AWS EKS to Vultr VKE migration, Terraform, FluxCD/GitOps, Cloudflare, Vault/External Secrets, Velero, Prometheus, Grafana, Loki, Trivy, Kyverno, Claude, Codex, and K8sGPT.",
        "Design AI-augmented testing for JR-Ops and product delivery using k6, Playwright, Maestro, PHPUnit, Node tests, Swagger/OpenAPI verification, and production-safe runbooks.",
    ]:
        add_bullet(doc, item)

    add_heading(doc, "Senior Software Engineer (Remote) - Nomadiccare, Australia | 2024 - Present", 2)
    for item in [
        "Build connected healthcare products for clinicians, care teams, and patients across a React web portal, Swift iOS app, Kotlin Android app, and Firebase Cloud Functions backend in australia-southeast1.",
        "Deliver care plans, health task tracking, provider directory, HealthEngine booking, telehealth video/chat, document workflows, Google Drive integration, Stripe billing, SMS/OTP, fall prevention, progress/badges, referrals, and admin management.",
        "Apply Claude Code for AI-augmented development, Playwright for web E2E, Maestro for Android/iOS mobile E2E, and GitHub Actions/Firebase deployment workflows.",
    ]:
        add_bullet(doc, item)

    add_heading(doc, "Software Engineer - Line Reflection LTD | June 2022 - June 2024", 2)
    for item in [
        "Built client products using Node.js, Laravel, Spring Boot, ASP.NET Core, React.js, Next.js, Angular, MySQL, MSSQL, PostgreSQL, Docker, AWS, and Google Cloud Run.",
        "Produced solution architecture, UML/database models, customer requirement analysis, feedback resolution, deployment support, and maintainable business application delivery.",
    ]:
        add_bullet(doc, item)

    add_heading(doc, "Associate Software Engineer - Line Reflection LTD | June 2021 - June 2022", 2)
    for item in [
        "Delivered full-stack features using Node.js, Laravel, ASP.NET Core, React.js, Next.js, REST APIs, relational databases, and customer-facing deployment workflows.",
    ]:
        add_bullet(doc, item)

    add_heading(doc, "Technical Stack", 1)
    add_label_detail_table(
        doc,
        [
            ("Languages", "JavaScript, TypeScript, PHP, Java, Kotlin, Swift, C#"),
            ("Web / Backend", "React.js, Next.js, Node.js, Express.js, Laravel, Spring Boot, NestJS, ASP.NET Core, Angular, Redux Toolkit, Tailwind CSS, Bootstrap"),
            ("Mobile", "Swift, Kotlin, React Native / Expo"),
            ("Data", "MySQL, MSSQL, PostgreSQL, MongoDB, Firebase / Firestore, Redis"),
            ("Cloud / DevOps", "AWS, Google Cloud Run, Firebase, Docker, Kubernetes, Vultr VKE, Terraform, FluxCD/GitOps, Cloudflare, Vault / External Secrets, Velero, Prometheus, Grafana, Loki, Trivy, Kyverno"),
            ("Testing", "Playwright, Maestro, k6, PHPUnit, Node test runner, Swagger/OpenAPI, Postman, Firebase emulators"),
            ("AI Tools", "Claude Code, OpenAI Codex, Cursor, Goose, Minimax, OpenCode, K8sGPT"),
            ("Integrations", "Stripe, Twilio, HealthEngine, Google Drive API, Google Calendar API, Zoom SDK, Algolia, Meilisearch, payment gateways"),
        ],
    )

    add_heading(doc, "Education & Awards", 1)
    add_label_detail_table(
        doc,
        [
            ("BSc in CSE", "American International University-Bangladesh (AIUB), July 2017 - Jan 2021, GPA 3.99/4.00"),
            ("HSC", "Metropolitan College, 2014 - 2016, GPA 5.00/5.00"),
            ("Awards", "Summa Cum Laude; Dean's List Honors; AIUB Academic Scholarship with 70% tuition waiver"),
            ("Research", "Blood Donation System Design using Blockchain - undergraduate thesis research"),
            ("Languages", "English, Bangla"),
        ],
    )

    footer = doc.sections[0].footer.paragraphs[0]
    style_paragraph(footer, before=0, after=0, line=1.0, align=WD_ALIGN_PARAGRAPH.CENTER)
    set_run_font(footer.add_run("Md Raihanul Islam - AI-Augmented Resume"), size=9, color=MUTED)

    doc.save(OUT)


if __name__ == "__main__":
    build_doc()
