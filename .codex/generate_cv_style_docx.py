from pathlib import Path
from shutil import copyfile

from docx import Document
from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_TAB_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.opc.constants import RELATIONSHIP_TYPE as RT
from docx.shared import Inches, Pt, RGBColor


OUT_CV = Path("public/Raihanul_Islam_AI_Augmented_CV.docx")
OUT_RESUME_COMPAT = Path("public/Raihanul_Islam_AI_Augmented_Resume.docx")

FONT = "Times New Roman"
BLUE = RGBColor(0, 79, 144)
BLUE_HEX = "004F90"
GRAY = RGBColor(120, 120, 120)
INK = RGBColor(0, 0, 0)
PAGE_WIDTH = Inches(6.93)
RIGHT_TAB = Inches(6.93)


def set_run_font(run, size=10.2, color=INK, bold=None, italic=None):
    run.font.name = FONT
    run._element.rPr.rFonts.set(qn("w:ascii"), FONT)
    run._element.rPr.rFonts.set(qn("w:hAnsi"), FONT)
    run.font.size = Pt(size)
    if color is not None:
        run.font.color.rgb = color
    if bold is not None:
        run.bold = bold
    if italic is not None:
        run.italic = italic


def set_para(paragraph, before=0, after=2.5, line=1.03, align=None, keep_next=False):
    fmt = paragraph.paragraph_format
    fmt.space_before = Pt(before)
    fmt.space_after = Pt(after)
    fmt.line_spacing = line
    if align is not None:
        paragraph.alignment = align
    if keep_next:
        fmt.keep_with_next = True


def set_bottom_border(paragraph, color="000000", size="6"):
    p_pr = paragraph._p.get_or_add_pPr()
    p_bdr = p_pr.find(qn("w:pBdr"))
    if p_bdr is None:
        p_bdr = OxmlElement("w:pBdr")
        p_pr.append(p_bdr)
    bottom = p_bdr.find(qn("w:bottom"))
    if bottom is None:
        bottom = OxmlElement("w:bottom")
        p_bdr.append(bottom)
    bottom.set(qn("w:val"), "single")
    bottom.set(qn("w:sz"), size)
    bottom.set(qn("w:space"), "2")
    bottom.set(qn("w:color"), color)


def add_hyperlink(paragraph, text, url, size=10.2, bold=False, italic=False):
    rel_id = paragraph.part.relate_to(url, RT.HYPERLINK, is_external=True)
    hyperlink = OxmlElement("w:hyperlink")
    hyperlink.set(qn("r:id"), rel_id)

    run = OxmlElement("w:r")
    r_pr = OxmlElement("w:rPr")

    fonts = OxmlElement("w:rFonts")
    fonts.set(qn("w:ascii"), FONT)
    fonts.set(qn("w:hAnsi"), FONT)
    r_pr.append(fonts)

    color = OxmlElement("w:color")
    color.set(qn("w:val"), BLUE_HEX)
    r_pr.append(color)

    sz = OxmlElement("w:sz")
    sz.set(qn("w:val"), str(int(size * 2)))
    r_pr.append(sz)

    no_underline = OxmlElement("w:u")
    no_underline.set(qn("w:val"), "none")
    r_pr.append(no_underline)

    if bold:
        r_pr.append(OxmlElement("w:b"))
    if italic:
        r_pr.append(OxmlElement("w:i"))

    run.append(r_pr)
    text_node = OxmlElement("w:t")
    if text.startswith(" ") or text.endswith(" "):
        text_node.set("{http://www.w3.org/XML/1998/namespace}space", "preserve")
    text_node.text = text
    run.append(text_node)
    hyperlink.append(run)
    paragraph._p.append(hyperlink)


def add_segments(paragraph, segments, size=10.2, color=INK):
    for segment in segments:
        if isinstance(segment, str):
            text, opts = segment, {}
        else:
            text, opts = segment
        if not text:
            continue
        if opts.get("url"):
            add_hyperlink(
                paragraph,
                text,
                opts["url"],
                size=opts.get("size", size),
                bold=opts.get("bold", False),
                italic=opts.get("italic", False),
            )
        else:
            run = paragraph.add_run(text)
            set_run_font(
                run,
                size=opts.get("size", size),
                color=opts.get("color", color),
                bold=opts.get("bold"),
                italic=opts.get("italic"),
            )


def add_right_tab(paragraph):
    paragraph.paragraph_format.tab_stops.add_tab_stop(RIGHT_TAB, WD_TAB_ALIGNMENT.RIGHT)


def add_section(doc, title):
    p = doc.add_paragraph()
    set_para(p, before=8, after=4, line=1.0, keep_next=True)
    set_bottom_border(p)
    run = p.add_run(title)
    set_run_font(run, size=13.6, bold=True)
    return p


def add_text(doc, segments, before=0, after=5, line=1.05, size=10.3):
    p = doc.add_paragraph()
    set_para(p, before=before, after=after, line=line)
    add_segments(p, segments if isinstance(segments, list) else [segments], size=size)
    return p


def add_bullet(doc, segments, after=2.0):
    p = doc.add_paragraph(style="List Bullet")
    set_para(p, before=0, after=after, line=1.02)
    p.paragraph_format.left_indent = Inches(0.31)
    p.paragraph_format.first_line_indent = Inches(-0.16)
    add_segments(p, segments if isinstance(segments, list) else [segments], size=10.0)
    return p


def add_entry(doc, title, meta=None, org=None, org_url=None, date=None, bullets=None, after=4):
    p = doc.add_paragraph()
    set_para(p, before=1.5, after=1, line=1.0, keep_next=True)
    add_right_tab(p)
    add_segments(p, [(title, {"bold": True, "size": 10.8})], size=10.8)
    if meta:
        p.add_run("\t")
        if isinstance(meta, list):
            add_segments(p, meta, size=10.0)
        else:
            add_segments(p, [(meta, {"italic": True})], size=10.0)

    if org or date:
        p2 = doc.add_paragraph()
        set_para(p2, before=0, after=1, line=1.0, keep_next=True)
        add_right_tab(p2)
        if org_url:
            add_hyperlink(p2, org, org_url, size=10.0, italic=True)
        elif org:
            add_segments(p2, [(org, {"italic": True, "color": BLUE})], size=10.0)
        if date:
            p2.add_run("\t")
            add_segments(p2, [(date, {"italic": True})], size=10.0)

    for item in bullets or []:
        add_bullet(doc, item)
    if after:
        spacer = doc.add_paragraph()
        set_para(spacer, before=0, after=after, line=1.0)


def add_simple_entry(doc, title_segments, meta_segments=None, sublines=None, bullets=None, after=4):
    p = doc.add_paragraph()
    set_para(p, before=1.5, after=1, line=1.0, keep_next=True)
    add_right_tab(p)
    add_segments(p, title_segments, size=10.8)
    if meta_segments:
        p.add_run("\t")
        add_segments(p, meta_segments, size=10.0)
    for subline in sublines or []:
        add_text(doc, subline, before=0, after=1, line=1.0, size=10.0)
    for item in bullets or []:
        add_bullet(doc, item)
    if after:
        spacer = doc.add_paragraph()
        set_para(spacer, before=0, after=after, line=1.0)


def add_skill_line(doc, label, text):
    add_text(doc, [(label + ": ", {"bold": True}), text], after=4, size=10.3)


def remove_table_borders(table):
    tbl_pr = table._tbl.tblPr
    borders = tbl_pr.find(qn("w:tblBorders"))
    if borders is None:
        borders = OxmlElement("w:tblBorders")
        tbl_pr.append(borders)
    for edge in ["top", "left", "bottom", "right", "insideH", "insideV"]:
        node = borders.find(qn(f"w:{edge}"))
        if node is None:
            node = OxmlElement(f"w:{edge}")
            borders.append(node)
        node.set(qn("w:val"), "nil")


def set_cell_width(cell, width):
    tc_pr = cell._tc.get_or_add_tcPr()
    tc_w = tc_pr.find(qn("w:tcW"))
    if tc_w is None:
        tc_w = OxmlElement("w:tcW")
        tc_pr.append(tc_w)
    tc_w.set(qn("w:w"), str(width))
    tc_w.set(qn("w:type"), "dxa")


def add_references(doc):
    table = doc.add_table(rows=1, cols=2)
    table.autofit = False
    remove_table_borders(table)
    widths = [4680, 4680]
    for idx, cell in enumerate(table.rows[0].cells):
        set_cell_width(cell, widths[idx])
        cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.TOP
        for p in cell.paragraphs:
            set_para(p, before=0, after=0, line=1.0)

    left = table.cell(0, 0)
    right = table.cell(0, 1)
    left.paragraphs[0].clear()
    add_segments(left.paragraphs[0], [("Saiful Islam Raju", {"bold": True, "size": 10.8})])
    for line in [
        "Chief Executive Officer",
        "Line Reflection LTD,",
        "Dhaka, Bangladesh.",
        "Phone -- +880 1742089259",
    ]:
        add_text(left, line, after=0, line=1.0, size=10.0)
    p = left.add_paragraph()
    set_para(p, before=0, after=0, line=1.0)
    add_segments(p, ["E-mail -- ", ("saiful.raju@linereflection.com", {"url": "mailto:saiful.raju@linereflection.com"})], size=10.0)

    right.paragraphs[0].clear()
    add_segments(right.paragraphs[0], [("Dr. Md. Masuduzzaman", {"bold": True, "size": 10.8})])
    for line in [
        "Postdoctoral Fellow,",
        "Kumoh National Institute of Technology,",
        "Gumi, South Korea.",
        "Phone -- (054) 478-7468",
    ]:
        add_text(right, line, after=0, line=1.0, size=10.0)
    p = right.add_paragraph()
    set_para(p, before=0, after=0, line=1.0)
    add_segments(p, ["E-mail -- ", ("masud.prince@kumoh.ac.kr", {"url": "mailto:masud.prince@kumoh.ac.kr"})], size=10.0)


def add_field(paragraph, instr):
    run = paragraph.add_run()
    fld_begin = OxmlElement("w:fldChar")
    fld_begin.set(qn("w:fldCharType"), "begin")
    instr_text = OxmlElement("w:instrText")
    instr_text.set("{http://www.w3.org/XML/1998/namespace}space", "preserve")
    instr_text.text = instr
    fld_sep = OxmlElement("w:fldChar")
    fld_sep.set(qn("w:fldCharType"), "separate")
    fld_text = OxmlElement("w:t")
    fld_text.text = "1"
    fld_end = OxmlElement("w:fldChar")
    fld_end.set(qn("w:fldCharType"), "end")
    run._r.append(fld_begin)
    run._r.append(instr_text)
    run._r.append(fld_sep)
    run._r.append(fld_text)
    run._r.append(fld_end)
    set_run_font(run, size=9, color=GRAY, italic=True)


def add_footer(doc):
    footer = doc.sections[0].footer.paragraphs[0]
    set_para(footer, before=0, after=0, line=1.0, align=WD_ALIGN_PARAGRAPH.CENTER)
    run = footer.add_run("Md Raihanul Islam - Page ")
    set_run_font(run, size=9, color=GRAY, italic=True)
    add_field(footer, " PAGE ")
    run = footer.add_run(" of ")
    set_run_font(run, size=9, color=GRAY, italic=True)
    add_field(footer, " NUMPAGES ")


def configure_document(doc):
    section = doc.sections[0]
    section.page_width = Inches(8.5)
    section.page_height = Inches(11)
    section.top_margin = Inches(0.79)
    section.bottom_margin = Inches(0.79)
    section.left_margin = Inches(0.79)
    section.right_margin = Inches(0.79)
    section.footer_distance = Inches(0.42)

    styles = doc.styles
    normal = styles["Normal"]
    normal.font.name = FONT
    normal._element.rPr.rFonts.set(qn("w:ascii"), FONT)
    normal._element.rPr.rFonts.set(qn("w:hAnsi"), FONT)
    normal.font.size = Pt(10.2)
    normal.paragraph_format.space_before = Pt(0)
    normal.paragraph_format.space_after = Pt(2.5)
    normal.paragraph_format.line_spacing = 1.03

    bullet = styles["List Bullet"]
    bullet.font.name = FONT
    bullet._element.rPr.rFonts.set(qn("w:ascii"), FONT)
    bullet._element.rPr.rFonts.set(qn("w:hAnsi"), FONT)
    bullet.font.size = Pt(10.0)
    bullet.paragraph_format.space_before = Pt(0)
    bullet.paragraph_format.space_after = Pt(2.0)
    bullet.paragraph_format.line_spacing = 1.02
    bullet.paragraph_format.left_indent = Inches(0.31)
    bullet.paragraph_format.first_line_indent = Inches(-0.16)


def add_header(doc):
    p = doc.add_paragraph()
    set_para(p, before=0, after=0, line=1.0, align=WD_ALIGN_PARAGRAPH.CENTER)
    run = p.add_run("Md Raihanul Islam")
    set_run_font(run, size=25, bold=True)

    p = doc.add_paragraph()
    set_para(p, before=0, after=8, line=1.0, align=WD_ALIGN_PARAGRAPH.CENTER)
    run = p.add_run("AI-Augmented Software Developer  -  AI-Augmented Test Engineer  -  AI-Augmented DevOps Engineer")
    set_run_font(run, size=12.3)

    p = doc.add_paragraph()
    set_para(p, before=0, after=4, line=1.0, align=WD_ALIGN_PARAGRAPH.CENTER)
    set_run_font(
        p.add_run("House no. 824, Road no. Sastapur Moddapara, Fatulla, Narayanganj, Dhaka - 1400, Bangladesh"),
        size=9.8,
    )

    p = doc.add_paragraph()
    set_para(p, before=0, after=2, line=1.0, align=WD_ALIGN_PARAGRAPH.CENTER)
    add_segments(
        p,
        [
            ("mdraihanulislam716@gmail.com", {"url": "mailto:mdraihanulislam716@gmail.com"}),
            "   |   +880 1780034452   |   ",
            ("mdraihan.netlify.app", {"url": "https://mdraihan.netlify.app/"}),
            "   |   ",
            ("mdraihanulislam", {"url": "https://linkedin.com/in/mdraihanulislam"}),
        ],
        size=9.8,
    )

    p = doc.add_paragraph()
    set_para(p, before=0, after=8, line=1.0, align=WD_ALIGN_PARAGRAPH.CENTER)
    add_hyperlink(p, "mdraihan34988", "https://github.com/mdraihan34988", size=9.8)


def build_doc():
    doc = Document()
    doc.core_properties.title = "Md Raihanul Islam's CV"
    doc.core_properties.author = "Md Raihanul Islam"
    doc.core_properties.subject = "AI-Augmented Software Developer, Test Engineer, and DevOps Engineer"

    configure_document(doc)
    add_header(doc)

    add_section(doc, "Professional Summary")
    add_text(
        doc,
        "AI-augmented Software Developer, Test Engineer, and DevOps Engineer with 5+ years of professional experience building scalable SaaS, healthcare, eCommerce, CRM, LMS, workforce, and payment-enabled platforms. Currently Lead Software Engineer at Line Reflection LTD and Senior Software Engineer (Remote) at Nomadiccare (Australia). Specialise in React.js, Next.js, Node.js, Laravel, Spring Boot, Firebase, Swift, Kotlin, React Native / Expo, Docker, Kubernetes, Terraform, and cloud-native delivery. Recent work combines production development with AI-assisted workflows: Nomadiccare web/iOS/Android healthcare suite with Playwright and Maestro automation; CodersTrust JobReady AWS EKS to Vultr VKE migration with 93.5% cost reduction; JR-Ops k6 load-testing packages; NBR operator attendance mobile/admin platform; Great American Rickshaw Hunt bilingual QR PWA; and epharma Laravel/React healthcare commerce.",
        after=6,
    )

    add_section(doc, "AI-Augmented Positioning")
    add_bullet(doc, [("AI-augmented Software Developer: ", {"bold": True}), "Use Claude Code, Codex, Cursor, Goose, Minimax, and OpenCode for architecture exploration, implementation planning, code review, refactoring, documentation, and faster delivery across React, Next.js, Laravel, Spring Boot, Firebase, Swift, Kotlin, and React Native products."])
    add_bullet(doc, [("AI-augmented Test Engineer: ", {"bold": True}), "Design practical automated test coverage using Playwright for web E2E, Maestro for iOS/Android E2E, k6 for authenticated load tests, PHPUnit / Laravel feature tests, Node test suites, and API verification with Swagger/OpenAPI-backed workflows."])
    add_bullet(doc, [("AI-augmented DevOps Engineer: ", {"bold": True}), "Apply K8sGPT, Codex, Claude, Terraform, Kubernetes, FluxCD/GitOps, Cloudflare, Vault / External Secrets, Velero, Prometheus, Grafana, Loki, Trivy, and Kyverno for infrastructure analysis, migration, observability, security checks, backup readiness, and operational decision-making."], after=5)

    add_section(doc, "Education")
    add_simple_entry(
        doc,
        [("American International University-Bangladesh (AIUB)", {"url": "https://www.aiub.edu/", "bold": True, "size": 10.8})],
        [("July 2017 - Jan 2021", {"italic": True})],
        [[("Bachelor of Science in Computer Science & Engineering", {"italic": True})]],
        [["GPA: 3.99/4.0 (", ("View Certificate", {"url": "https://drive.google.com/file/d/1WhhhojIyD00yvsM7STNcfNzR6TNMbvKB/view?usp=sharing"}), ")"]],
        after=2,
    )
    add_simple_entry(
        doc,
        [("Higher Secondary Certificate (HSC)", {"url": "https://cambrian.edu.bd/metropolitan/", "bold": True, "size": 10.8})],
        [("2014 - 2016", {"italic": True})],
        bullets=[["GPA: 5.00/5.00 (", ("View Certificate", {"url": "https://drive.google.com/file/d/1OBJqogVBL4kLggNRW4aWBMvXRi_GirsB/view?usp=sharing"}), ")"]],
        after=4,
    )

    add_section(doc, "Experience")
    add_entry(
        doc,
        "Lead Software Engineer",
        "Middle Badda, Dhaka",
        "Line Reflection LTD",
        "https://linereflection.com/",
        "June 2024 - Present",
        [
            "Lead solution architecture, full-stack development, code review, technical planning, and delivery coordination across SaaS, healthcare, eCommerce, CRM, LMS, finance, and payment platforms",
            "Distribute and guide work of junior developers and UI/UX designers; conduct code reviews and technical planning sessions",
            "Full-stack development: Node.js, Laravel, Spring Boot, ASP.NET Core (C#), React.js, Next.js, Angular, NestJS; mobile: Kotlin (Android), Swift (iOS); databases: MySQL, MSSQL, PostgreSQL",
            [("AI-augmented DevOps (CodersTrust JobReady / JRV): ", {"bold": True}), "Led migration from AWS EKS to Vultr Kubernetes Engine (VKE), achieving 93.5% cloud cost reduction (~$37,260/year saved); applied Claude, Codex, and K8sGPT across Terraform IaC, FluxCD/GitOps, Cloudflare Tunnel/WAF, Vault / External Secrets, Velero backups, Prometheus, Grafana, Loki, Trivy, and Kyverno"],
            [("AI-augmented testing (JR-Ops): ", {"bold": True}), "Built k6 authenticated learner load-test packages and strict evidence gates for Moodle/JobReady capacity, stress, and cliff investigations, including all-layer telemetry, fixture validation, and production-safe runbooks"],
            "Deployment via Docker, AWS, Google Cloud Run, Kubernetes, and CI/CD pipelines",
        ],
        after=3,
    )
    add_entry(
        doc,
        "Senior Software Engineer - Remote",
        "Australia (Remote)",
        "Nomadiccare",
        "https://nomadiccare.com.au/",
        "2024 - Present",
        [
            "Building a connected healthcare SaaS platform serving clinicians, care teams, and patients across Australia",
            [("Web Portal (React.js): ", {"bold": True}), "care plan management, patient health task tracking, provider directory, HealthEngine appointment booking, telehealth video & chat, Stripe subscription billing, Google Drive integration, SMS/OTP, fall prevention, admin management"],
            [("iOS (Swift): ", {"bold": True}), "health monitoring tasks (blood pressure, blood glucose, BMI, sleep, steps, weight, calories, pain level), gamified progress & badges, telehealth chat via Firebase RTDB, care buddy, referrals, onboarding"],
            [("Android (Kotlin): ", {"bold": True}), "full feature mirror of iOS app; production & staging environments, APK/AAB release pipeline; versioned Android builds (1.2.x)"],
            [("Backend: ", {"bold": True}), "Firebase Cloud Functions (Node.js, australia-southeast1) - 14 API domains covering auth, health task completion, Stripe billing, SMS/OTP, video/telehealth, webhooks, and Firestore scheduled triggers"],
            [("AI & automation: ", {"bold": True}), "Claude Code (AI-augmented development), GitHub Actions / Firebase deployment workflows, Playwright (web E2E testing), Maestro (automated mobile E2E testing for Android and iOS)"],
        ],
        after=3,
    )
    add_entry(
        doc,
        "Software Engineer",
        "Middle Badda, Dhaka",
        "Line Reflection LTD",
        "https://linereflection.com/",
        "June 2022 - June 2024",
        [
            "Full-stack development across multiple client products using Node.js, Laravel, Spring Boot, ASP.NET Core (C#), React.js, Next.js, Angular; database design (MySQL, MSSQL, PostgreSQL)",
            "Solution architecture design, UML database modelling, customer requirement analysis and feedback resolution",
            "Deployment of solutions via Docker, AWS, and Google Cloud Run",
        ],
        after=2,
    )
    add_entry(
        doc,
        "Associate Software Engineer",
        "Middle Badda, Dhaka",
        "Line Reflection LTD",
        "https://linereflection.com/",
        "June 2021 - June 2022",
        [
            "Full-stack development using Node.js, Laravel, ASP.NET Core, React.js, Next.js",
            "Customer requirement analysis and feedback resolution; deployment of developed solutions",
        ],
        after=2,
    )
    add_entry(
        doc,
        "Software Engineer Intern",
        "Mohakhali DOHS, Dhaka",
        "Line Reflection LTD",
        "https://linereflection.com/",
        "Jan 2021 - May 2021",
        ["Integrated Figma designs into frontend using React.js and Next.js"],
        after=2,
    )
    add_entry(
        doc,
        "Teaching Assistant",
        "Kuratoli, Dhaka",
        "American International University-Bangladesh (AIUB)",
        "https://www.aiub.edu/",
        "Sep 2020 - Dec 2020",
        [
            "Assisted the professor in developing course materials, formulating examination questions, and evaluating student performance for Web Technologies and C# courses",
            "Supported students in lab classes to understand and resolve programming tasks",
        ],
        after=4,
    )

    add_section(doc, "Research Experience")
    add_simple_entry(
        doc,
        [("Blood Donation System Design using Blockchain", {"bold": True, "size": 10.8})],
        [("May 2020 - Dec 2020", {})],
        ["Undergraduate Thesis Research Work", "Supervisor: Tohedul Islam"],
        after=4,
    )

    add_section(doc, "Awards and Achievements")
    add_simple_entry(
        doc,
        [("Summa Cum Laude", {"bold": True, "size": 10.8})],
        [("View Certificate", {"url": "https://drive.google.com/file/d/134CeYSip9xAbblZ2lYfqW40yW8jKX_6w/view?usp=sharing", "italic": True})],
        ["from American International University-Bangladesh for academic excellence"],
        after=2,
    )
    add_simple_entry(
        doc,
        [("Dean's List Honors", {"bold": True, "size": 10.8})],
        [
            ("Fall 2018-2019", {"url": "https://drive.google.com/file/d/1eVGm_7XB6WDGLBgC7CEb6vQd8ZXBH1Df/view?usp=sharing", "italic": True}),
            (", ", {}),
            ("Spring 2018-2019", {"url": "https://drive.google.com/file/d/1Woqqf4nYCTQybLgJl_WuiPfQWWTMUnOt/view?usp=sharing", "italic": True}),
        ],
        [
            "from American International University-Bangladesh (two semesters, 4.00 GPA each)",
            [("Academic Scholarship", {"bold": True})],
            "from American International University-Bangladesh - 70% tuition fee waiver for exceptional academic performance",
        ],
        after=5,
    )

    add_section(doc, "Projects")
    projects = [
        (
            "CodersTrust JobReady - AI-augmented DevOps",
            [("jobready.global", {"url": "https://www.jobready.global/", "italic": True})],
            [
                "AI-augmented DevOps and test engineering for a workforce development SaaS platform serving 270,000+ learners in Bangladesh",
                "Led full migration from AWS EKS to Vultr Kubernetes (VKE), reducing cloud costs by 93.5% (~$37,260/year saved)",
                "Applied Claude, Codex, and K8sGPT for infrastructure analysis, k6 load-testing, performance optimisation, and operational decisions",
                [("Stack: ", {"bold": True}), "Kubernetes, Vultr VKE, FluxCD/GitOps, Terraform IaC, Docker, Cloudflare Tunnel/WAF, Vault / External Secrets, Velero, k6, Prometheus, Grafana, Loki, Trivy, Kyverno, Claude, Codex, K8sGPT; platforms: Moodle LMS, WordPress+WooCommerce, Mautic CRM, Shlink, LimeSurvey"],
            ],
        ),
        (
            "Nomadiccare - Connected Healthcare Platform",
            [("nomadiccare.com.au", {"url": "https://nomadiccare.com.au/", "italic": True})],
            [
                "Built a connected healthcare SaaS platform serving clinicians, care teams, and patients across Australia",
                [("Web Portal (React.js): ", {"bold": True}), "care plan management, patient health task tracking, provider directory, HealthEngine appointment booking, telehealth video & chat, Stripe subscription billing, SMS/OTP, Google Drive integration, fall prevention, admin management"],
                [("iOS (Swift) & Android (Kotlin): ", {"bold": True}), "health monitoring tasks (blood pressure, blood glucose, BMI, sleep, steps, weight, calories, pain level), gamified progress & badges, telehealth chat via Firebase RTDB, care buddy, referrals, onboarding"],
                [("Backend: ", {"bold": True}), "Firebase Cloud Functions (Node.js, australia-southeast1) - 14 API domains: auth, health task completion, Stripe billing, SMS/OTP, video/telehealth, webhooks, Firestore triggers"],
                [("AI & automation: ", {"bold": True}), "Claude Code (AI-augmented development), Playwright (web E2E testing), Maestro (automated mobile E2E testing), GitHub Actions / Firebase deployment workflows"],
            ],
        ),
        (
            "NBR Operator Attendance Platform",
            [
                ("Admin", {"url": "https://fieldmonitor.ferixinfotech.com/", "italic": True}),
                (" / ", {"italic": True}),
                ("Operator", {"url": "https://fieldmonitor.ferixinfotech.com/operator", "italic": True}),
            ],
            [
                "Built a mobile attendance and monitoring system with Expo / React Native operator app, Laravel 13 backend, MySQL database, Swagger/OpenAPI documentation, Docker local stack, and server-rendered admin panel",
                "Implemented role-based admin access, organization scoping, reports, device history, activity logs, mobile registration APIs, reCAPTCHA v3, offline attendance queues, reconnect sync, and work-area request logging",
                [("Testing: ", {"bold": True}), "Laravel PHPUnit unit/feature coverage, Node test suites for mobile utilities/offline sync, Swagger documentation tests, domain schema tests, mobile security tests, and admin panel feature tests"],
                [("Links: ", {"bold": True}), "Admin - ", ("fieldmonitor.ferixinfotech.com", {"url": "https://fieldmonitor.ferixinfotech.com/"}), "; Operator - ", ("fieldmonitor.ferixinfotech.com/operator", {"url": "https://fieldmonitor.ferixinfotech.com/operator"})],
            ],
        ),
        (
            "Great American Rickshaw Hunt - Bilingual QR PWA",
            [("freedom250treasurehunt.com", {"url": "https://freedom250treasurehunt.com/", "italic": True})],
            [
                "Built a bilingual English/Bangla QR scavenger hunt PWA for US Embassy Dhaka where participants scan 54 American-state-themed rickshaws, unlock state information, join leaderboards, and qualify for coupon/prize rewards",
                [("Stack: ", {"bold": True}), "React 18, TypeScript, Vite, React Router, Tailwind CSS, shadcn/ui, Radix, Lucide, TanStack Query, i18next, html5-qrcode, Lovable Cloud / PostgreSQL 15 with RLS, GoTrue auth, Edge Functions, Storage, Supabase Realtime chat"],
                [("Testing: ", {"bold": True}), "Playwright E2E coverage for authentication, admin dashboard, content management, coupon/award logic, prizes, super-admin roles, audit log, and access control"],
            ],
        ),
        (
            "Pharmacy & Healthcare Platform",
            [("epharma.com.bd", {"url": "https://epharma.com.bd/", "italic": True})],
            [
                "Developed an online pharmacy and healthcare ordering platform with product catalog, medicine ordering workflows, and customer management",
                [("Stack: ", {"bold": True}), "Laravel 8, React.js, Blade, Bootstrap, MySQL, Laravel Scout / Meilisearch, Pathao courier integration, barcode/PDF/export tooling; ", ("Payment: ", {"bold": True}), "UCB, Nagad, Bkash; ", ("Hosted: ", {"bold": True}), "Digital Ocean"],
                [("Testing: ", {"bold": True}), "PHPUnit unit and feature tests for order completion emails, courier collect amount, customer address CRUD/ownership/default rules, payment link generation, delivery route safety, trusted browser, account lock, refund merging, and payment sync services"],
            ],
        ),
        (
            "ORSFX - Trading CRM & Monitoring Platform",
            [("orsfx.com", {"url": "https://orsfx.com/", "italic": True})],
            ["Developed a CRM, TGR, and IB module to manage MetaTrader 5 trading software users, fund distribution, profit reporting, and agent commission workflows", [("Stack: ", {"bold": True}), "ASP.NET Core (C#), React.js, Tailwind CSS, MSSQL; ", ("Hosted: ", {"bold": True}), "AWS"]],
        ),
        (
            "IFII - Website with CRM & CMS",
            [("ifii.ca", {"url": "https://ifii.ca/", "italic": True})],
            ["Developed a website with CRM and CMS for a Canadian client to manage customers and grow business", [("Stack: ", {"bold": True}), "NestJS (microservice), Next.js, Bootstrap, MongoDB; ", ("Other: ", {"bold": True}), "Docker, Postman; ", ("Hosted: ", {"bold": True}), "AWS EC2"]],
        ),
        (
            "Natural Supplements eCommerce Platform",
            [("truehealthbooster", {"url": "https://truehealthbooster.com/", "italic": True})],
            ["Developed a supplements and wellness product selling platform", [("Stack: ", {"bold": True}), "Laravel, React.js, Blade, Bootstrap, MySQL; ", ("Payment: ", {"bold": True}), "NMI; ", ("Hosted: ", {"bold": True}), "Digital Ocean"]],
        ),
        (
            "Online Learning Platform (Twtor)",
            [("twtor.xyz", {"url": "https://www.twtor.xyz/", "italic": True})],
            ["Developed an online tutoring platform where users can create study groups, upload materials, and host online sessions", [("Stack: ", {"bold": True}), "Laravel, Next.js, React.js (Admin Panel), Tailwind CSS, MySQL; ", ("Other: ", {"bold": True}), "Docker, Zoom SDK, Algolia; ", ("Payment: ", {"bold": True}), "Stripe; ", ("Hosted: ", {"bold": True}), "Google Cloud Run"]],
        ),
        (
            "US Immigration Form Filing Website",
            [("filemyvisa.com", {"url": "https://filemyvisa.com/", "italic": True})],
            ["Developed a guided US immigration form filing website with step-by-step application flows and admin management", [("Stack: ", {"bold": True}), "Node.js, Next.js, React.js (Admin Panel), Bootstrap, MSSQL; ", ("Other: ", {"bold": True}), "Docker, Postman; ", ("Payment: ", {"bold": True}), "Authorize.net, Square; ", ("Hosted: ", {"bold": True}), "Google Cloud Run"]],
        ),
        (
            "Global Technologies - Corporate Website",
            [("global-gr.jp", {"url": "https://global-gr.jp/", "italic": True})],
            ["Built a responsive corporate website for a Japanese client", [("Stack: ", {"bold": True}), "HTML, Tailwind CSS, JavaScript"]],
        ),
        (
            "Fundraising Platform",
            [("peakfund.net", {"url": "https://peakfund.net/", "italic": True})],
            ["Built a fundraising platform for organisations to create campaigns and receive donations", [("Stack: ", {"bold": True}), "WordPress, MySQL"]],
        ),
        ("WCIS School Management Software", [("2025", {"italic": True})], ["Built a school management system covering accounting, inventory, appraisal, leave management, and student results", [("Stack: ", {"bold": True}), "Laravel, React.js, MySQL, Bootstrap"]]),
        ("Tender & Inventory Management System", [("2024", {"italic": True})], ["Built a tender and inventory management system for business operations", [("Stack: ", {"bold": True}), "Laravel, React.js, MySQL, Bootstrap"]]),
        ("Employee Recognition Platform", [("2023", {"italic": True})], ["Built a Slack-integrated employee recognition platform and automated attendance system", [("Stack: ", {"bold": True}), "Angular, Spring Boot, Tailwind CSS, Docker, Redis, Kafka, PostgreSQL; Slack Bot API"]]),
        ("Full Stack Inventory Management System (ASP.NET)", [("GitHub", {"url": "https://github.com/mdraihan34988/FullStack_IMS", "italic": True})], [[("Stack: ", {"bold": True}), "ASP.NET Web API 2, Entity Framework (Code First), Generic Repository Pattern, REST API, HATEOAS, jQuery, Ajax, Bootstrap 4, MSSQL"]]),
    ]
    for title, meta, bullets in projects:
        add_simple_entry(doc, [(title, {"bold": True, "size": 10.8})], meta, bullets=bullets, after=2)

    add_section(doc, "MOOCS")
    add_bullet(doc, ["Python Data Structures from Coursera. ", ("View Certificate", {"url": "https://coursera.org/share/ddd781371535809cbc45708b97af6e9d"})])
    add_bullet(doc, ["Build a Simple App in Android Studio with Java from Coursera. ", ("View Certificate", {"url": "https://coursera.org/share/d3ea633228fd16eea02b75f566c739e6"})])
    add_bullet(doc, ["AI for Everyone from Coursera. ", ("View Certificate", {"url": "https://coursera.org/share/af226b838ed0da331f29c4a36d16b5c1"})], after=5)

    add_section(doc, "Technical Skills")
    add_skill_line(doc, "Programming Languages", "JavaScript, TypeScript, PHP, Java, Kotlin, Swift, C#")
    add_skill_line(doc, "Frameworks & Libraries", "React.js, Next.js, Node.js, Express.js, Laravel, Spring Boot, NestJS, ASP.NET Core, Angular, Redux Toolkit, Tailwind CSS, Bootstrap")
    add_skill_line(doc, "Mobile", "Swift (iOS - Nomadiccare), Kotlin (Android - Nomadiccare), React Native / Expo (NBR Operator Attendance)")
    add_skill_line(doc, "Databases", "MySQL, MSSQL, PostgreSQL, MongoDB, Firebase / Firestore, Redis")
    add_skill_line(doc, "Cloud & DevOps", "AWS, Google Cloud Run, Docker, Kubernetes, Vultr VKE, Terraform, FluxCD/GitOps, GitHub Actions, Firebase deploys, Cloudflare, Vault / External Secrets, Velero, Prometheus, Grafana, Loki, Trivy, Kyverno, CI/CD Pipelines")
    add_skill_line(doc, "Testing & Automation", "Playwright, Maestro, k6, PHPUnit, Node test runner, Swagger/OpenAPI, Postman, Firebase emulators")
    add_skill_line(doc, "Other", "Git, REST API, Stripe, Twilio, HealthEngine, Google Drive API, Google Calendar API, Postman, Figma, Zoom SDK, Algolia, Meilisearch")
    add_skill_line(doc, "Languages", "English, Bangla")

    add_section(doc, "AI & Automation Tools")
    add_bullet(doc, [("Claude Code", {"bold": True}), " - AI-augmented software development (Nomadiccare healthcare platform)"])
    add_bullet(doc, [("OpenAI Codex", {"bold": True}), " - AI-assisted coding and infrastructure decisions (CodersTrust JobReady)"])
    add_bullet(doc, [("K8sGPT", {"bold": True}), " - Kubernetes cluster analysis and AI-driven infrastructure operations"])
    add_bullet(doc, [("Goose", {"bold": True}), " - AI developer agent for local automation and development workflows"])
    add_bullet(doc, [("Minimax, OpenCode", {"bold": True}), " - AI coding assistants for development productivity"])
    add_bullet(doc, [("Cursor", {"bold": True}), " - AI-powered code editor for accelerated development workflows"])
    add_bullet(doc, [("Playwright", {"bold": True}), " - Web E2E test automation (browser testing across Chromium, Firefox, WebKit)"])
    add_bullet(doc, [("Maestro", {"bold": True}), " - Automated mobile E2E test automation (iOS & Android, Nomadiccare)"])
    add_bullet(doc, [("k6", {"bold": True}), " - Authenticated load testing, stress testing, capacity investigations, and performance evidence capture for JobReady/JR-Ops"], after=5)

    add_section(doc, "References")
    add_references(doc)
    add_footer(doc)

    OUT_CV.parent.mkdir(parents=True, exist_ok=True)
    doc.save(OUT_CV)
    copyfile(OUT_CV, OUT_RESUME_COMPAT)


if __name__ == "__main__":
    build_doc()
