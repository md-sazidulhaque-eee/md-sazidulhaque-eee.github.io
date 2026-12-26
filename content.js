/* ============================================================
   YOUR COURSES AND LECTURE FILES
   This is the only file you need to edit to add a lecture.

   TO ADD A LECTURE FILE (PDF)
   1. Upload the PDF into the "lectures" folder.
      Use a simple name with no spaces, such as 4827-s7-review.pdf
   2. Find the course below and copy one of its lines.
   3. Change the four parts between the quote marks:
      ['Slides','Title','Short detail','file-name.pdf'],
      The first word can be Slides, Sheet, Notes, Manual, Project or Video.

   TO ADD A YOUTUBE VIDEO
      ['Video','Title','20 min','yt:VIDEO_ID'],
      The VIDEO_ID is the part after "watch?v=" in the YouTube link.

   IMPORTANT
   - Every line needs its quote marks, its brackets and a comma at the end.
   - Don't use an apostrophe (') inside a title.
   - If the page shows an error after a change, undo that change.
   ============================================================ */

/* Courses: [code, title, semesters taught] */
const courses=[
['EEE-4827','Measurement and Instrumentation','Spring and Autumn 2026'],
['EEE-4828','Measurement and Instrumentation Sessional','Spring and Autumn 2026'],
['EEE-4753','VLSI I','Spring 2023, Autumn 2024'],
['EEE-4754','VLSI I Sessional','Spring 2023'],
['EEE-3621','Engineering Electromagnetism','Spring 2023 and 2025, Autumn 2023 to 2025'],
['EEE-3519','Power System Analysis','Spring 2024'],
['EEE-3508','Circuit Simulation Sessional','Spring and Autumn 2026'],
['EEE-3505','Microprocessor and Interfacing','Spring 2025 to Spring 2026'],
['EEE-2407','Digital Electronics','Spring 2023 to Autumn 2025'],
['EEE-2408','Digital Electronics Sessional','Spring 2023 to Autumn 2025'],
['EEE-2301','Electronics I','Autumn 2024']];

/* Courses shown on the home page */
const homeCourses=['EEE-4827','EEE-4828','EEE-3508'];

/* PROJECTS
   Each project has these parts:
   ['Title','Type and time','What it is and what you did',[['Link name','link']],'photo.jpg'],
   If there is no link, write [] in its place. The photo is optional: upload it
   into the "images" folder and write its file name as the last part. */
const projects=[
['Teaching resources','Open to every student and visitor.',[
['EEE Lab Hub','Website, 2026','An open website for EEE-3508 and EEE-4828. Every experiment has an interactive demo, a short summary and practice questions with answers, and there are calculators for the designs. It also has help for Proteus errors, Arduino and soldering, and ideas for student projects.',[['Open the Lab Hub','lab-hub/']]],
['Lab manuals for two courses','Teaching material, 2026','The EEE-3508 manual moves from circuit theorems to designing and soldering a printed circuit board, in ten experiments. The EEE-4828 manual has eight sensor and meter experiments with Arduino programs. Students helped to improve both with their lab work.',[['EEE-3508 manual','lectures/3508-lab-manual.pdf'],['EEE-4828 manual','lectures/4828-lab-manual.pdf']]],
['Learn and Teach','YouTube lectures','Recorded lectures on VLSI layout in Cadence, digital electronics and PCB design. The VLSI series starts from an inverter and goes on to NAND and XOR gates, with design rule and LVS checks.',[['YouTube channel','https://www.youtube.com/@md.sazzad336'],['Lecture library','#lectures']]],
['Losing one line','Interactive demo','A five-bus power network that runs in the browser. Disconnect any line and a DC power flow shows at once whether the remaining lines can carry the load. It explains the N-1 rule, a basic idea in power systems.',[['Try the demo','#research']]],
]],
['Projects I guide in my courses','What students build, and where to find the instructions.',[
['Design and make your own PCB','EEE-3508','Students design, simulate, lay out, solder and test their own circuit board, then explain it at a demonstration.',[['Course page','#guide/EEE-3508'],['30 project ideas','lab-hub/#eee-3508']]],
['Multi-sensor system for industry','EEE-4828','Students design a measuring system for a real industry in Bangladesh, with at least three different sensors. Groups who wish can choose a small research project with real sensors in its place.',[['Course page','#guide/EEE-4828'],['Research projects','lab-hub/#research']]],
['Digital system in hardware','EEE-2408','Groups of three to five combine combinational and sequential logic in one working circuit, first in simulation and then on hardware.',[['Course page','#guide/EEE-2408'],['Instructions','lectures/2408-project-instructions.pdf']]],
]],
['My projects at CUET','Work from my B.Sc. in EEE, 2017 to 2022.',[
['Sleep stage classification with deep learning','B.Sc. thesis, 2022','A comparison of two neural networks, RNN and GRU, for classifying sleep stages. With Rakayet Rafi, supervised by Dr. Rashed Md. Murad Hasan.',[['Papers and theses','#papers']]],
['Electrical design of a five-storey building','Six-month project, 2020','An electrical design of a five-storey building.',[]],
['Paired smart room lock and intruder alert','Two-month project, 2020','A room lock circuit paired with an alert for intruders.',[]],
['500 kVA high-voltage transformer design','Six-month project, 2019','The design of a 500 kVA high-voltage transformer.',[]],
['Brake failure indicator for vehicles','Six-month project, 2018','An indicator that warns of brake failure in a vehicle.',[]],
]]];
/* Projects shown on the home page (use the exact titles) */
const homeProjects=['Lab manuals for two courses','Learn and Teach','Losing one line','Multi-sensor system for industry'];

/* Lecture files, course by course */
const lib=[
['EEE-4827','Measurement and Instrumentation',[
['Slides','Introduction to measurement and instrumentation','Segment 1, lecture 1','4827-s1-introduction.pdf'],
['Slides','Functional elements of a measurement system','Segment 1, lecture 2','4827-s1-measurement-system.pdf'],
['Slides','Current and voltage measurement','Segment 2, lecture 1','4827-s2-current-voltage.pdf'],
['Slides','PMMC and electrodynamometer instruments','Segment 2, lecture 2: shunts, multipliers, errors','4827-s2-pmmc.pdf'],
['Slides','Sensors and transducers','Segment 4: classification, LVDT, strain gauge','4827-s4-transducer.pdf'],
['Slides','Flow measurement transducers','Segment 5: turbine, electromagnetic, ultrasonic','4827-s5-flow.pdf'],
['Slides','Measurement of liquid level','Segment 5: float, resistive, capacitive, ultrasonic','4827-s5-liquid-level.pdf'],
['Slides','Measurement of pressure','Segment 5: LVDT, capacitive, piezoelectric','4827-s5-pressure.pdf'],
['Slides','Measurement of temperature','Segment 5: RTD, thermistor, thermocouple','4827-s5-temperature.pdf'],
['Slides','Data transmission and telemetry','Segment 6: land line, RF, AM and FM','4827-s6-telemetry.pdf'],
['Sheet','Rectifier-type instruments','Form factor, multipliers and waveform error, with examples','4827-sheet-rectifier-instruments.pdf'],
['Sheet','Flow measurement','Lecture sheets with worked examples','4827-sheet-flow.pdf'],
['Sheet','Liquid level','Lecture sheets with practice questions','4827-sheet-liquid-level.pdf'],
['Sheet','Data transmission and telemetry','Lecture sheets with practice questions','4827-sheet-telemetry.pdf'],
['Video','Ammeters and voltmeters','Segment 2, recorded lecture','1znsywBtYzwKQgv5-uDCcSHYkBWMYEE5B'],
['Video','Digital-to-analog converters','Recorded lecture','1R7tIs6sr5oB0W8qMGvyyINy7YfKNZBkm'],
]],

['EEE-3508','Circuit Simulation Sessional',[
['Manual','EEE-3508 lab manual','Ten experiments, a soldering guide and the PCB final project','3508-lab-manual.pdf'],
['Notes','PCB design in Proteus','Lecture notes','3508-pcb-design-notes.pdf'],
['Sheet','Design and analysis of active filters','Low-pass, high-pass, band-pass and band-stop, with design examples','3508-active-filters-sheet.pdf'],
['Sheet','RC, RL and RLC circuits','Phase, frequency response, resonance and time constant','3508-rc-rl-rlc-sheet.pdf'],
['Sheet','PCB practice circuits','Power supply, motor speed control, amplifier, low-pass filter','3508-pcb-practice-circuits.pdf'],
['Video','Basics of PCB design in Proteus','Recorded lecture, 58 min','yt:jLltSSkFoHs'],
['Video','Experiment 1','Recorded lab lecture','1NL7UKLy8F2Dz_ndgyhXQ1c3Tx2pd8V6s'],
['Video','Experiment 2','Recorded lab lecture','1WaNCIsSmnxV5uoBGG7UWuhVs70FpStCY'],
['Video','Experiment 3','Recorded lab lecture','1T40bxC7Y8gWmQ2VbmxW5gNyqmFcd8pY7'],
['Video','Experiment 4','Recorded lab lecture','1YeygBnNVvIaewsG7iwhKCl4asEKng4Df'],
['Video','Experiment 8, part 1','Recorded lab lecture','1Q54ztInXjZpj0ZPsovyP7lzCYI1EQZKq'],
['Video','Experiment 8, part 2','Recorded lab lecture','1lLIGvs-myeI-EorbVvXuT8QW_Q9xsXyT'],
['Video','Experiment 8, part 3','Recorded lab lecture','1-tzmHnxRWsDLoFGyTFfXLbn5Q-9l-CCs'],
]],

['EEE-4828','Measurement and Instrumentation Sessional',[
['Manual','EEE-4828 lab manual','Eight experiments with Arduino programs','4828-lab-manual.pdf'],
['Sheet','Flow rate measurement with the YF-S201','Experiment 6, lecture sheet','4828-exp6-flow-sheet.pdf'],
['Sheet','Motion detection with a PIR sensor','Experiment 8, lecture sheet with Arduino program','4828-exp8-pir-sheet.pdf'],
['Project','Final project description and rubric','Project requirements and marking, 20 marks','4828-project-rubric.pdf'],
['Slides','PIR sensor','Passive infrared sensing','1oGwfYmicwmVuB9R8AMXMnqCDNG5dV-Ix'],
['Video','PIR sensor experiment','Experiment 8, recorded lab lecture','1STv-KycX7X-9ukhcrV0Gdx9pePeVVmwT'],
]],

['EEE-4754','VLSI I Sessional',[
['Video','Inverter schematic design','Cadence, 34 min','yt:ewt1vWmc0BI'],
['Video','Inverter symbol design','Cadence, 11 min','yt:JkW39zPEfE4'],
['Video','NMOS and PMOS layout, part 1','Layout from scratch, 10 min','yt:KwgEL_lfBLo'],
['Video','NMOS and PMOS layout, part 2','Layout from scratch, 36 min','yt:c_bCL6EA_nE'],
['Video','Inverter layout','Layout from scratch, 34 min','yt:_toyhg7XQfU'],
['Video','Layout basics, DRC rules and LVS','19 min','yt:mnMBjUt1lwk'],
['Video','NAND gate schematic and operation','CMOS, 17 min','yt:VtiTJnGGcKY'],
['Video','NAND gate layout with DRC and LVS check','Layout from scratch, 64 min','yt:kTblh5JM3Uo'],
['Video','Schematic-driven NAND layout, part 1','47 min','yt:F9LFI4wfkOM'],
['Video','Schematic-driven NAND layout, part 2','29 min','yt:3YmZsC27RHE'],
['Video','Standard cell layout of an inverter','47 min','yt:LzM7KBwod58'],
['Video','XOR gate schematic and layout','Cadence, 2 hours 5 min','yt:6yvkie_CbhY'],
]],

['EEE-2407','Digital Electronics',[
['Slides','Binary systems and codes','Segment 1: number bases, complements, binary codes','2407-s1-binary-systems.pdf'],
['Slides','Boolean algebra and functions','Segment 2: theorems, minterms, maxterms','2407-s2-boolean-algebra.pdf'],
['Video','Complements','Number systems, 39 min','yt:42_YK37F6lY'],
['Video','Subtraction with r\u2019s complement','Number systems, 33 min','yt:SfzvzVYH8cU'],
]],

['EEE-2408','Digital Electronics Sessional',[
['Project','Student project instructions','Project list, checkpoints and rubric','2408-project-instructions.pdf'],
['Video','RS flip-flop design in Proteus','16 min','yt:COWeu8tgkGg'],
['Video','JK flip-flop with NAND latch','1 min','yt:IIVwlvoaexw'],
]]];
