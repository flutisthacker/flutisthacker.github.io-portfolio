export function onRequest(context) {
  return new Response(JSON.stringify(getMetaData(context.params.resume)));
}
let myData;
let myData2={
        "saman":{
            "personal":{
                "title":"Saman Maharjan",
                "contact":"9803042890",
                "email":"saman.maharjan96@gmail.com",
                "location":"Teku, Kathmandu",
                "position":"QA Engineer"
            },
            "awards":[

            ],
            "skills":["Initiative",
                "Eager to Learn",
                "Workingin/as a team",
                "Adaptability",
                "Automation tools: cypress and selenium.",
                "SDLC: SCRUM, AGILE, kanban methodology",
                "Software: Google Docs, Sheets, Presentation, VS Code",
                "OS: windows",
                "Version Control Tools: Github, Gitlab, Bitbucket",
                "Used languages like Java, RoR, C#, and .NET.",
                "Project management tools: Trello, Jira.",
                "APItools: Jmeter, Postman.",
                "Data visualization: Tableau",
                "Documentation tools: Confluence, Testrails, Slack.",
                "Monitoring tools: Datadog, logrocket, Heap analytics."],
            "language":["English","Newari","Nepali","Hindi"],
                "experience":[
        {
            "title":"Software Quality Engineer",
            "date":"2020-2026",
            "location":"KUDO.inc",
            "logo":"https://website-cdn.kudo.ai/wp-content/uploads/2024/05/kudo-logo-header.svg",
            "description":"",
            "points":"Analyze and clarify requirements with team members.||Performed manual functional testing of application features and bugs.||Writing test cases and scenarios for the new features and bugs using test rails.||Performed various types of testing such as sanity, smoke, and regression testing in non-production and production environments.||Used testrails for production sanity testing and ensuring production stability.||Worked with Trello and Jira for project management.||Collaborated with DevOps and Developers for testing new application features and infrastructure changes.||Worked with Kanban and sprint methodologies in a team.||Worked in API testing on features with the help of Postman||Worked with Azure SDK and websockets for machine translation for human speech||Partly handled scrum on project and Release management||Test case automation with test agent.||Data validation to test AI with LLM model implementation.||Extended test on integration and POC applications||Planned & Reviewed test plan and scenario||Verification of Application vulnerability threats||Co-Organized onsite event for the team.|| Performed manual functional testing of the application features.|| Identify problem areas and bugs of the application.|| Re-test fixed defects.|| Ensureproduction environment sanity testing and stabilization.|| Performed various types of testing such as sanity, smoke, and regression testing.|| Worked in a team & discussed bugs with developers with limited access.|| Exploratory testing on AI-based application|| Functional testing for the data-based applications.|| Used google docs for documenting bug lists.|| Used Trello for bug tracking.|| Learned API testing for AI based applications."
        },
        {
            "title":"Backend developer",
            "date":"2018-2019",
            "location":"Bazaar Factory",
            "logo":"./images/bf.png",
            "description":"",
            "points":"Developed application features for e-commerce platforms.|| Fixed application bugs and developed features according to clients’ needs.|| Developed dashboard and e-commerce websites using API application and liquid templating.|| UsedTrello, Gitlab/Github/Bitbucket for project management.|| Workedwithversion control systems.|| LearnedRuby onRails and liquid templating.|| Fixedandtested application bugs.|| Learnedsoftware development methodologies."
        },
        {
            "title":"Youth Member",
            "date":"2020-2025",
            "location":"Youth Corner Club",
            "logo":"./images/ycc%20logo.png",
            "description":"Organizing youth member of the 3-5 Inter-School Grand Art Competition. || Youth Corner Club Marathons. || Yearly Health Camps."
        },
        {
            "title":"Member",
            "date":"2025-2027",
            "location":"Youth Corner Club",
            "logo":"./images/ycc%2050.png",
            "points":"",
            "description":"Core member in the part of organizing the 6th and 7th Inter-School Grand Art Competition.||5th Youth corner club marathon. || Had a divine oppurtunity to host/organize the barha barsha pachali bhairab nach for about 2 days. || Part of organizing and celebration on 50th Anniversary of the Youth Corner Club."
        },
        {
            "title":"Flautist",
            "date":"2018-2019",
            "location":"Palaa:",
            "logo":"./images/ycc%2050.png",
            "description":"Had a chance to join competition with Astra khala and win 3rd position.; Organized own tya si tya at yamari punhi with Palaa: team; Had chance to share stage with the kutumba team and other talented musicians."
        },
        {
            "title":"Flautist",
            "date":"2018-2015",
            "location":"Sur Sutra",
            "logo":"./images/ycc%2050.png",
            "description":"Had a wonderful time once playing with Late. Singer Bhriguram Shrestha sir.;  Organized own tya si tya at yamari punhi with Sur sutra team; Had chance to play for Radio nepal."
        }
    ],
            "training":[
                {
                    "title":"Scrum Master workshop",
                    "date":"2022",
                    "location":"Prakash Aryal",
                    "description":"Registered Scrum Master under the Scrumlab platform. Short workshop on learning the scrum methods and its implementation."
                },
                {
                    "title":"Preventing Discrimination & Harassment: Global Employee V3.3",
                    "date":"2021-2025",
                    "location":"KUDO",
                    "description":"Learned about the harassment and discrimination that may arise in the company and learnt ways to prevent it."
                },
                {
                    "title":"Game development training",
                    "date":"2019",
                    "location":"Red Fox Studio",
                    "description":"Learned creating a game using unity 3d game engine using C# as language and Visual code studio as a code editor"
                },
                {
                    "title":"Blockchain Workshop",
                    "date":"2017",
                    "location":"IIMS College",
                    "description":""
                },
                {
                    "title":"ASP.net workshop",
                    "date":"2017",
                    "location":"IIMS College",
                    "description":""
                },
                {
                    "title":"Big data Workshop",
                    "date":"2017",
                    "location":"IIMS College",
                    "description":"Attended the workshop as a participant and learned about the V3, Hadoop, data types."
                },
                {
                    "title":"Mass Communication workshop",
                    "date":"2017",
                    "location":"KTM Metropolitician",
                    "description":"Attended a week long workshop where we learnt the process of hosting."
                },
                {
                    "title":"Workshop Cum training Program on SELF Management",
                    "date":"2017",
                    "location":"IIMS College",
                    "description":"Attended workshop for self management and time management conducted by guruji shri yogacharya arun kumar"
                },
                {
                    "title":"PHP Advance Workshop",
                    "date":"2017",
                    "location":"IIMS College",
                    "description":"Organized a workshop as a vice president and learned about the GitHub and OOPandSQLconcept on PHP."
                },
                {
                    "title":"Microsoft Student Partnership Training- Networking Workshop",
                    "date":"2017",
                    "location":"IIMS College",
                    "description":"Learned about IPv4, IPv6, and networking."
                },
                {
                    "title":"Microsoft Office Package",
                    "date":"2013",
                    "location":"Pentasoft Institute, Jamal",
                    "description":"Learned about Microsoft Word, Excel, and Powerpoint."
                },
                {
                    "title":"Graphic Designing and Web Designing",
                    "date":"2017",
                    "location":"Pentasoft Institute, Jamal",
                    "description":"Learned graphics designing using Adobe Photoshop and web designing using HTML5 and CSS."
                }
            ],
            "projects involved":[
                {
                    "title":"Transpose Notes",
                    "date":"2019",
                    "location":"./notes",
                    "img":"TNnepali.jpg",
                    "description":"As a musician rooted in Nepali culture and the instruments from the childhood. I often dreamt of creating something personal to music. I found it as quite a hassle to save multiple notations and its mostly time consuming to transpose the note from one to another."
                },
                {
                    "title":"Dhime Notes",
                    "date":"2021",
                    "location":"./dhime",
                    "img":"dhime.jpeg",
                    "description":"As a musician rooted in Nepali culture and the instruments from the childhood. I often dreamt of creating something personal to music. I found it as quite a hassle to search for instrument notations and its mostly time consuming."
                },
                {
                    "title":"File Extension",
                    "date":"2025",
                    "location":"./#",
                    "img":"fileExt.jpeg",
                    "description":"A file extension currently on my mind which lets users to explore files in the device with a good User experience"
                },
                {
                    "title":"Shayari notes",
                    "date":"2024",
                    "location":"./shayar",
                    "img":"TNList.jpeg",
                    "description":"the memory and the emotion of my life."
                },
                {
                    "title":"Educational notes",
                    "date":"2024",
                    "location":"./mcsnotes",
                    "img":"",
                    "description":"Notes of the MCS information I gathered in a platform."
                },
                {
                    "title":"Virtual Card",
                    "date":"2025",
                    "location":"./vcard",
                    "img":"vcard.jpeg",
                    "description":"People can scan and add your contact details."
                },
                {
                    "title":"Universal Markup Language",
                    "date":"2026",
                    "location":"./uml",
                    "img":"uml.png",
                    "description":"create 10 different app data emails, document, content easily from the page"
                },
                {
                    "title":"lists of projects",
                    "date":"2026",
                    "location":"./all",
                    "img":"all.png",
                    "description":"lists of all the personal projects"
                },
                {
                    "title":"Vedic app",
                    "date":"2026",
                    "location":"./vedic",
                    "img":"vedic.png",
                    "description":"lists of all the personal projects"
                },
                {
                    "title":"rainmeter sidebar customizations",
                    "date":"2026",
                    "location":"./rainmeter",
                    "img":"rainmeter.png",
                    "description":"customize the rainmeter sidebar as a dock"
                },
                {
                    "title":"Autohot keys customizations",
                    "date":"2026",
                    "location":"./ahk",
                    "img":"ahk.png",
                    "description":"customize the rainmeter sidebar as a dock"
                },
                {
                    "title":"cindy exercise planner and tracker",
                    "date":"2026",
                    "location":"./cindy",
                    "img":"cindy.png",
                    "description":"cindy exercise planner and tracker"
                },
                {
                    "title":"short language learner",
                    "date":"2026",
                    "location":"./language",
                    "img":"lang.png",
                    "description":"quickly lear langauge with its glossary"
                },
                {
                    "title":"svg applicaption creator",
                    "date":"2026",
                    "location":"./htmltosvg",
                    "img":"",
                    "description":"create application in svg itself"
                }
            ],
            "education":[
                {
                    "title":"Masters in computer science and multimedia",
                    "name":"Lincoln university, Hattisar",
                    "date":"2025",
                    "description":"I am currently pursuing a Master’s degree in Computer Science, focusing on advanced topics such as algorithms, machine learning, and software engineering. This program is enhancing my expertise in developing innovative solutions and tackling complex computational problems. My studies are deepening my understanding of cutting-edge technologies and equipping me with the skills needed to drive impactful projects in the tech industry.",
                    "logo":"./images/lincoln.png",
                    "marks":"3.74 GPA",
                    "location":"Putalisadak, Kathmandu"
                },
                {
                    "title":"Bachelor in computer Science (Hons)",
                    "name":"UCSI University, Malaysia",
                    "date":"2025",
                    "description":"I hold a Bachelor's degree with Honors in Computing Science, where I gained a solid foundation in core computing principles and technologies. My coursework covered key areas such as programming, data structures, algorithms, and software development, equipping me with both theoretical insights and practical skills. This degree provided me with a robust understanding of computing fundamentals and problem-solving techniques, preparing me for diverse roles in the technology sector.",
                    "logo":"./images/IIMS.png",
                    "marks":"3.00 GPA",
                    "location":"Putalisadak, Kathmandu"
                },
                {
                    "title":"High School",
                    "name":"Everest International College",
                    "date":"2020",
                    "description":"I have pursued higher education in Computer Science, building on a foundational background in Commerce. This unique combination has allowed me to integrate technical proficiency with a strong understanding of business principles. My studies in Computer Science have provided me with expertise in programming, data analysis, and system design, while my commerce background has equipped me with insights into financial management, market analysis, and strategic planning. This interdisciplinary approach enables me to effectively bridge the gap between technology and business, driving innovative solutions that align with organizational goals.",
                    "logo":"./images/eic.jpg",
                    "marks":"3.26 GPA",
                    "location":"Solteemode, Kathmandu"
                },
                {
                    "title":"School Leaving Certificate",
                    "name":"Gillette International Boarding Secondary School (SLC)",
                    "date":"2017-2018",
                    "description":"I completed my secondary education with excellent results, demonstrating strong academic performance across a broad range of subjects. This solid foundation in key areas such as mathematics, science, and language arts has equipped me with essential skills in problem-solving, critical thinking, and effective communication. My commitment to academic excellence during this period laid the groundwork for my continued success in higher education and professional endeavors.",
                    "logo":"./images/eic.jpg",
                    "marks":"3.45 GPA",
                    "location":"Kalimati, Kathmandu"
                }
            ],
            "summary":"As a dedicated Quality Engineer with three years of hands-on experience, complemented by an additional year in back-end development, I bring a unique blend of skills to ensure top-notch product quality and performance. My background in quality assurance has equipped me with a keen eye for detail and a deep understanding of testing methodologies, while my experience in back-end development has honed my technical expertise and problem-solving abilities. This combination allows me to bridge the gap between quality and development seamlessly, driving efficiency and excellence in every project I undertake.",
            "referencesAvailable":false,
            "references":[
                {
                    "name":"Anil Shrestha",
                    "company":"KUDO.inc",
                    "title":"QA Automation Engineer",
                    "email":"nl.shrestha@gmail.com",
                    "phone":""
                },
                {
                    "name":"Kelina Shrestha",
                    "company":"Innovative technology",
                    "title":" Senior Ruby and Rails Developer",
                    "email":"kelishrestha@gmail.com",
                    "phone":"9843267472"
                },
                {
                    "name":" Laurent Le Guyader",
                    "company":"KUDO",
                    "title":"PeopleOperations Manager",
                    "email":"Laurent@kudoway.com",
                    "phone":"9845364868"
                }
            ],
            "links":{
                "facebook":"https://www.facebook.com/saman.maharjan3",
                "x":"https://www.twitter.com/maharjandsaman",
                "instagram":"https://www.instagram.com/samanmaharjan",
                "linkedin":"https://www.linkedin.com/in/saman-maharjan-97s/",
                "youtube":"https://www.youtube.com/@samanmaharjan1440",
                "youtubeWatch":["https://www.youtube.com/watch?v=","4uoe0r2dSKE","dhEsvhtMyC0","6_bmZ5hC3Aw","VPrfDpZbrIc","Jhg66OMRzg4","WmRBGbsI0II","SgI7pnft_QY"]
            },
            "travel":[]
            
        },
        "aarju":{
    "personal":{
        "title":"Aarju Dangol",
        "contact":"9840390991",
        "email":"aarjudangol10@gmail.com",
        "location":"Sanepa, Kathmandu",
        "position":"Administration Officer"
    },
    "awards":[
        {
            "title":"Dean Award",
            "location":"Oxford University",
            "date":"2023"
        }
    ],
    "skills":["Office Administration",
        "Administrative Support",
        "Bookkeeping",
        "Accounts Payable & Receivable",
        "Data Entry & Record Management",
        "Invoice Processing",
        "Bank Reconciliation",
        "Financial Documentation",
        "Customer Service",
        "Microsoft Office Suite (Word, Excel, Outlook)",
        "Accounting Software (QuickBooks, Tally, or similar)",
        "Document Preparation & Filing",
        "Calendar & Schedule Management",
        "Communication & Interpersonal Skills",
        "Time Management & Multitasking",
        "Attention to Detail",
        "Problem Solving",
        "Team Collaboration",
        "Confidentiality & Professionalism"
    ],
    "language":["English","Newari","Nepali","Hindi"],
    "experience":[
        {
            "title":"Accountant",
            "date":"2020-2025",
            "location":"Stallion",
            "logo":"./images/stallion.png",
            "description":"Assisted in designing wireframes and interactive prototypes using Figma for a mobile-based e-health application.;Created user personas and journey maps to build user-focused designs.;Developed responsive web page layouts and mobile app interfaces based on UI/UX best practices.; Developed low-fidelity and high-fidelity prototypes to simulate user interactions.  ",
            "points":""
        },
        {
            "title":"Administrative Office Assistant",
            "date":"November 2023 - May 2025 (1 year 7 months)",
            "location":"Pratham Trade Line Pvt ltd",
            "logo":"https://www.prathamtradeline.com/assets/images/logo.png",
            "description":"Managed billing operations in the FMCG sector, handled letter of credit (LC) documentation, processed cheque deposits, and coordinated with sales associates to ensure smooth financial and sales operations.",
            "points":""
        },
        {
            "title":"Administrative Assistant",
            "date":"November 2022 - October 2023 (1 year)",
            "location":"Zoom dental clinic Pvt ltd",
            "logo":"https://scontent.fktm7-1.fna.fbcdn.net/v/t39.30808-6/301960592_453766793470277_2868436646038975389_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=YFHzvvk-VfgQ7kNvwGLt9Ek&_nc_oc=AdnjlBfmAmUpljZcJqMKfkeHaq226DPhZCrCgJpmO9TkePkhWexAIYZnuVaCiUi2B-3cIUI1lhm3Tx_qZes3iUgQ&_nc_zt=23&_nc_ht=scontent.fktm7-1.fna&_nc_gid=X58pJSyyNFX54a1A8Q0xXg&oh=00_Afm1xTLUx-3kSBKX-wZ5-5Aa-fOBht6wB_wNq-r9Bh8ngg&oe=695341FE",
            "description":"Managed billing operations in the FMCG sector, handled letter of credit (LC) documentation, processed cheque deposits, and coordinated with sales associates to ensure smooth financial and sales operations.",
            "points":""
        },
        {
            "title":"Front Desk Attendant",
            "date":"June 2021 - July 2022 (1 year 2 months)",
            "location":"Zoom dental clinic Pvt ltd",
            "logo":"https://scontent.fktm7-1.fna.fbcdn.net/v/t39.30808-6/301960592_453766793470277_2868436646038975389_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=YFHzvvk-VfgQ7kNvwGLt9Ek&_nc_oc=AdnjlBfmAmUpljZcJqMKfkeHaq226DPhZCrCgJpmO9TkePkhWexAIYZnuVaCiUi2B-3cIUI1lhm3Tx_qZes3iUgQ&_nc_zt=23&_nc_ht=scontent.fktm7-1.fna&_nc_gid=X58pJSyyNFX54a1A8Q0xXg&oh=00_Afm1xTLUx-3kSBKX-wZ5-5Aa-fOBht6wB_wNq-r9Bh8ngg&oe=695341FE",
            "description":"Managed billing operations in the FMCG sector, handled letter of credit (LC) documentation, processed cheque deposits, and coordinated with sales associates to ensure smooth financial and sales operations.",
            "points":""
        }
    ],
    "training":[
        {
            "title":"Scrum Master workshop",
            "date":"2022",
            "location":"Prakash Aryal",
            "description":"Registered Scrum Master under the Scrumlab platform. Short workshop on learning the scrum methods and its implementation."
        }
    ],
    "projects involved":[],
    "education":[
        {
            "title":"Masters in Business",
            "name":"Oxbridge International HSS, Hattisar",
            "date":"2025",
            "description":"I am currently pursuing a Master’s degree in Computer Science, focusing on advanced topics such as algorithms, machine learning, and software engineering. This program is enhancing my expertise in developing innovative solutions and tackling complex computational problems. My studies are deepening my understanding of cutting-edge technologies and equipping me with the skills needed to drive impactful projects in the tech industry.",
            "logo":"https://oxbridge.edu.np/wp-content/uploads/2021/03/oxbrigde-logo.png",
            "marks":"",
            "location":"Putalisadak, Kathmandu"
        },
        {
            "title":"Bachelor of Business Studies, Business, Management, Marketing, and Related Support Service",
            "name":"Campion College",
            "date":"2025",
            "description":"I hold a Bachelor's degree with Honors in Computing Science, where I gained a solid foundation in core computing principles and technologies. My coursework covered key areas such as programming, data structures, algorithms, and software development, equipping me with both theoretical insights and practical skills. This degree provided me with a robust understanding of computing fundamentals and problem-solving techniques, preparing me for diverse roles in the technology sector.",
            "logo":"https://campioncollege.edu.np/wp-content/uploads/2023/02/campioncollege.png",
            "marks":"",
            "location":"Putalisadak, Kathmandu"
        },
        {
            "title":"High School",
            "name":"Oxbridge International HSS",
            "date":"2020",
            "description":"I have pursued higher education in Computer Science, building on a foundational background in Commerce. This unique combination has allowed me to integrate technical proficiency with a strong understanding of business principles. My studies in Computer Science have provided me with expertise in programming, data analysis, and system design, while my commerce background has equipped me with insights into financial management, market analysis, and strategic planning. This interdisciplinary approach enables me to effectively bridge the gap between technology and business, driving innovative solutions that align with organizational goals.",
            "logo":"https://campioncollege.edu.np/wp-content/uploads/2023/02/campioncollege.png",
            "marks":"3.26 GPA",
            "location":"Sanepa, Kathmandu"
        },
        {
            "title":"Radiant Reader's Academy",
            "name":"Radiant Reader's Academy",
            "date":"2017-2018",
            "description":"I completed my secondary education with excellent results, demonstrating strong academic performance across a broad range of subjects. This solid foundation in key areas such as mathematics, science, and language arts has equipped me with essential skills in problem-solving, critical thinking, and effective communication. My commitment to academic excellence during this period laid the groundwork for my continued success in higher education and professional endeavors.",
            "logo":"https://radiant.edu.np/wp-content/themes/radiant-readers-academy/images/logo.png",
            "marks":"3.45 GPA",
            "location":"Kalimati, Kathmandu"
        }
    ],
    "summary":"Detail-oriented and highly organized professional with experience in administrative support and accounting assistance. Skilled in managing office operations, maintaining records, handling correspondence, processing financial transactions, preparing reports, and supporting day-to-day business activities. Proficient in data entry, bookkeeping, document management, and customer service, with strong communication, organizational, and problem-solving abilities. Committed to accuracy, efficiency, and maintaining confidentiality in a fast-paced work environment.",
    "referencesAvailable":false,
    "references":[
        {
            "name":"Anil Shrestha",
            "company":"KUDO.inc",
            "title":"QA Automation Engineer",
            "email":"nl.shrestha@gmail.com",
            "phone":""
        }
    ],
    "links":{
        "facebook":"https://www.facebook.com/aarjudangol10",
        "x":"https://www.twitter.com/maharjandsaman",
        "instagram":"https://www.instagram.com/aarjudangol321",
        "linkedin":"https://www.linkedin.com/in/aarju-dangol-7115a1246"
    },
    "travel":[]
    },
        "delisha":{
    "personal":{
        "title":"Delisha Maharjan",
        "contact":"9826262128",
        "email":"delishamaharjan@gmail.com",
        "location":"Kritipur, Kathmandu",
        "position":"QA Engineer"

    }, 
    "awards":[
        {
            "title":"Dean Award",
            "location":"Taylors University",
            "date":"2022"
        }
    ],
    "skills":[
    ["figma","75"],
    ["Canva","75"],
    ["Adobe Photoshop (Basic)","25"],
    ["Web Development(HTML,CSS,","75"],
    ["Time management and problem-solving","75"],
    ["Communication","75"],
    ["Wireframing and Prototyping with Figma","58"],
    ["Database Systems: Oracle Database, MySQL","58"],
    ["Python","58"],
    ["MS Excel","58"]
    ],
    "language":["English","Newari","Dutch"],
    "experience":[
        {
            "title":"UI/UX Designer",
            "date":"Jan,2024 - Mar,2024",
            "logo":"https://codavatar.com/wp-content/uploads/2023/06/codavatar-logo.svg",
            "location":"Academic & Personal Projects",
            "description":"Assisted in designing wireframes and interactive prototypes using Figma for a mobile-based e-health application.;Created user personas and journey maps to build user-focused designs.;Developed responsive web page layouts and mobile app interfaces based on UI/UX best practices.; Developed low-fidelity and high-fidelity prototypes to simulate user interactions.  "
        },
        {
            "title":"UI/UX Designer",
            "date":"Jan,2024 - Mar,2024",
            "logo":"https://codavatar.com/wp-content/uploads/2023/06/codavatar-logo.svg",
            "location":"Codavatar Internship",
            "description":"https://codavatar.com/wp-content/uploads/2023/06/codavatar-logo.svg"
        },
        {
            "title":"UI/UX Designer",
            "date":"Jan,2025 - Mar,2026",
            "logo":"https://codavatar.com/wp-content/uploads/2023/06/codavatar-logo.svg",
            "location":"Codavatar Designer",
            "description":"https://codavatar.com/wp-content/uploads/2023/06/codavatar-logo.svg"
        }
    ],
    "training":[
        {
            "title":"AWS Cloud Practitioner Essetials",
            "date":"2022",
            "location":"IIMS",
            "description":""
        },
        {
            "title":"Exploring Networking with cisco packet tracer",
            "date":"2022",
            "location":"IIMS",
            "description":""
        }
    ],
    "projects involved":[
        {
            "title":"Mobile app (Care Hospital)",
            "date":"2022",
            "location":"https://www.figma.com/design/56BaK7FZNZdY9Yjz16wjh7/DelishaDangol_0355759?node-id=0-1&p=f&t=O6Nv54Xa",
            "description":"Designed a clean and user-friendly UI/UX for Care Hospital,focused on enhancing the digital healthcare experience.;The interface allows users to easily book appointments,log in securely and track their health progress in an intuitive, seamless flow.;Prioritized accessibility, simplicity, and visual clarity to make healthcare more approachable and efficient for all users.  "
        },
        {
            "title":"UI/UX Designer | Business Startup - IIMS College",
            "date":"2022",
            "location":"https://www.figma.com/design/eENKHilrciXatNnJ8WkrSV/Untitled?node-id=0-1&p=f&t=HkniF6apyAm0EA1Z0",
            "description":"   Created high-fidelity prototypes in Figma, focusing on user-centric design.; Mapped user journeys to showcase functionality and business value  "
        },
        {
            "title":"Professionalism at workplace Effective Communication",
            "date":"2022",
            "location":"https://www.youtube.com/watch?v=u0Qc3czZl_g",
            "description":"We have made a video on the basis of our project, Professionalism at Workplace. This video will help you develop the skills you need to excel in professional communication. Discover strategies for expressing yourself and boosting your confidence in any situation, from making presentations to sending emails."
        },
        {
            "title":"Tranquility Guild",
            "date":"2022",
            "location":" ",
            "description":"  I was actively involved in a project focused on sound healing and meditation to support mental well-being. As part of the initiative, we also developed a website platform where individuals facing mental health challenges could openly share their concerns and receive compassionate, supportive responses.  "
        },
        {
            "title":"Mental Health Website Using HTML,CSS & JAVASCRIPT",
            "date":"2022",
            "location":" ",
            "description":"https://github.com/delishadangol1/MayaCare/blob/main/index.html"
        }
    ],
    "education":[
        {
            "title":"Bachelor in computer Science (Hons)",
            "name":"Taylors University, Malaysia",
            "date":"2025",
            "marks":"",
            "location":"Putalisadak, Kathmandu"
        },
        {
            "title":"High School",
            "name":"Hetauda School of Management",
            "date":"2020",
            "marks":"3.26 GPA",
            "location":"Hetauda"
        },
        {
            "title":"Primary School (SEE)",
            "name":"Tulsi Meher Memorial School",
            "date":"2017-2018",
            "marks":"3.45 GPA",
            "location":"Hetauda"
        }
    ],
    "summary":"As an IT undergraduate specializing in UI/UX design, web development, and data analytics, I have gained hands-on experience through a variety of academic projects. These include designing user interfaces, creating digital content, and developing functional web applications. I'm well-versed in tools like Figma and Balsamiq, along with key web development technologies. My enthusiasm for artificial intelligence and data analytics drives me to keep learning and growing in these dynamic fields. Beyond my technical background, working as a receptionist and content creator has strengthened my communication, organization, and time management skills, while also reinforcing a strong sense of professionalism and responsibility.",
    "referencesAvailable":false,
    "references":[
        {
            "name":"Saman Maharjan",
            "company":"KUDO.inc",
            "title":"QA Engineer",
            "email":"saman.maharjan96@gmail.com",
            "phone":""
        },
        {
            "name":"Rami Maharjan",
            "company":"Proshore Nepal Pvt.Ltd",
            "title":"Senior.Net Developer",
            "email":"maharjanrami12@gmail.com",
            "phone":"9843267472"
        },
        {
            "name":"Aman Maharjan",
            "company":"EbPearls Pvt.Ltd",
            "title":" Senior Quality Analyst",
            "email":"amanmahrjan18@gmail.com",
            "phone":"9845364868"
        }
    ],
    "links":{
        "facebook":"https://www.facebook.com/saman.maharjan3",
        "x":"https://www.twitter.com/maharjandsaman",
        "instagram":"https://www.instagram.com/samanmaharjan",
        "linkedin":"https://www.linkedin.com/in/saman-maharjan-97s/"
    },
    "travel":[]
    },
    "lumu":{
            "personal":{
                "title":"Lumanti Manandhar",
                "contact":"9813703637",
                "email":"lumantimanandhar091@gmail.com",
                "location":"Lagan, Kathmandu",
                "position":"QA Engineer"
            },
            "awards":[

            ],
            "skills":[],
            "language":["English","Newari","Nepali","Hindi"],
                "experience":[
        {
            "title":"Software Quality Engineer",
            "date":"2020-2026",
            "location":"Leapfrog technology",
            "logo":"https://website-cdn.kudo.ai/wp-content/uploads/2024/05/kudo-logo-header.svg",
            "description":"Assisted in designing wireframes and interactive prototypes using Figma for a mobile-based e-health application.;Created user personas and journey maps to build user-focused designs.;Developed responsive web page layouts and mobile app interfaces based on UI/UX best practices.; Developed low-fidelity and high-fidelity prototypes to simulate user interactions.  ",
            "points":"Analyze and clarify requirements with team members.||Performed manual functional testing of application features and bugs.||Writing test cases and scenarios for the new features and bugs using test rails.||Performed various types of testing such as sanity, smoke, and regression testing in non-production and production environments.||Usedtestrails for production sanity testing and ensuring production stability.||WorkedwithTrello and Jira for project management.||Collaborated with DevOps and Developers for testing new application features and infrastructure changes.||WorkedwithKanban and sprint methodologies in a team.||WorkedinAPItesting on features with the help of Postman||WorkedwithAzure SDK and websockets for machine translation for human speech||Partly handled scrum on project and Release management||Testcase automation with test agent.||Datavalidation to test AI with LLM model implementation.||Extendedtest on integration and POC applications||PlannedandReviewed test plan and scenario||Verification of Application vulnerability threats||Co-Organized onsite event for the team.|| Performed manual functional testing of the application features.|| Identify problem areas and bugs of the application.|| Re-test fixed defects.|| Ensureproduction environment sanity testing and stabilization.|| Performed various types of testing such as sanity, smoke, and regression testing.|| Workedinateamanddiscussed bugs with developers with limited access.|| Exploratory testing on AI-based application|| Functional testing for the data-based applications.|| Usedgoogledocs for documenting bug lists.|| UsedTrello for bug tracking.|| LearnedAPI testing for AI based applications."
        }

    ],
            "training":[
                {
                    "title":"Scrum Master workshop",
                    "date":"2022",
                    "location":"Prakash Aryal",
                    "description":"Registered Scrum Master under the Scrumlab platform. Short workshop on learning the scrum methods and its implementation."
                },
            ],
            "projects involved":[
                {
                    "title":"Transpose Notes",
                    "date":"2019",
                    "location":"./notes",
                    "description":"As a musician rooted in Nepali culture and the instruments from the childhood. I often dreamt of creating something personal to music. I found it as quite a hassle to save multiple notations and its mostly time consuming to transpose the note from one to another."
                },
            ],
            "education":[
                {
                    "title":"Bachelor in computer Science (Hons)",
                    "name":"St. Xaviers Academy",
                    "date":"2025",
                    "description":"I hold a Bachelor's degree with Honors in Computing Science, where I gained a solid foundation in core computing principles and technologies. My coursework covered key areas such as programming, data structures, algorithms, and software development, equipping me with both theoretical insights and practical skills. This degree provided me with a robust understanding of computing fundamentals and problem-solving techniques, preparing me for diverse roles in the technology sector.",
                    "logo":"./images/IIMS.png",
                    "marks":"3.00 GPA",
                    "location":"Putalisadak, Kathmandu"
                },
                {
                    "title":"High School",
                    "name":"Everest International College",
                    "date":"2020",
                    "description":"I have pursued higher education in Computer Science, building on a foundational background in Commerce. This unique combination has allowed me to integrate technical proficiency with a strong understanding of business principles. My studies in Computer Science have provided me with expertise in programming, data analysis, and system design, while my commerce background has equipped me with insights into financial management, market analysis, and strategic planning. This interdisciplinary approach enables me to effectively bridge the gap between technology and business, driving innovative solutions that align with organizational goals.",
                    "logo":"./images/eic.jpg",
                    "marks":"3.26 GPA",
                    "location":"Solteemode, Kathmandu"
                },
                {
                    "title":"School Leaving Certificate",
                    "name":"Gillette International Boarding Secondary School (SLC)",
                    "date":"2017-2018",
                    "description":"I completed my secondary education with excellent results, demonstrating strong academic performance across a broad range of subjects. This solid foundation in key areas such as mathematics, science, and language arts has equipped me with essential skills in problem-solving, critical thinking, and effective communication. My commitment to academic excellence during this period laid the groundwork for my continued success in higher education and professional endeavors.",
                    "logo":"./images/eic.jpg",
                    "marks":"3.45 GPA",
                    "location":"Kalimati, Kathmandu"
                }
            ],
            "summary":"As a dedicated Quality Engineer with three years of hands-on experience, complemented by an additional year in back-end development, I bring a unique blend of skills to ensure top-notch product quality and performance. My background in quality assurance has equipped me with a keen eye for detail and a deep understanding of testing methodologies, while my experience in back-end development has honed my technical expertise and problem-solving abilities. This combination allows me to bridge the gap between quality and development seamlessly, driving efficiency and excellence in every project I undertake.",
            "referencesAvailable":false,
            "references":[
                {
                    "name":"Saman Maharjan",
                    "company":"KUDO.inc",
                    "title":"QA  Engineer",
                    "email":"saman.maharjan96@gmail.com",
                    "phone":""
                },
            ],
            "links":{
                "facebook":"https://www.facebook.com/saman.maharjan3",
                "x":"https://www.twitter.com/maharjandsaman",
                "instagram":"https://www.instagram.com/samanmaharjan",
                "linkedin":"https://www.linkedin.com/in/saman-maharjan-97s/",
                "youtube":"https://www.youtube.com/@samanmaharjan1440",
                "youtubeWatch":["https://www.youtube.com/watch?v=","4uoe0r2dSKE","dhEsvhtMyC0","6_bmZ5hC3Aw","VPrfDpZbrIc","Jhg66OMRzg4","WmRBGbsI0II","SgI7pnft_QY"]
            },
            "travel":[]
            
        },
        "blank":{
            "personal":{
                "title":"",
                "contact":"",
                "email":"",
                "location":"Nepal, Kathmandu",
                "position":""
            },
            "awards":[

            ],
            "skills":["Initiative"],
            "language":["English","spanish"],
                "experience":[
        {
            "title":"Position name",
            "date":"2020-2026",
            "location":"company name",
            "logo":"logo_url",
            "description":"",
            "points":""
        }
    ],
            "training":[
                {
                    "title":"training name",
                    "date":"2022",
                    "location":"john doe",
                    "description":""
                }
            ],
            "projects involved":[
                {
                    "title":"project name",
                    "date":"2019",
                    "location":"./notes",
                    "img":"image.jpg",
                    "description":""
                }
            ],
            "education":[
                {
                    "title":"",
                    "name":"",
                    "date":"2022",
                    "description":"",
                    "logo":"./images/logo.png",
                    "marks":"3.74 GPA",
                    "location":"Nepal, Kathmandu"
                }
            ],
            "summary":"As a dedicated Quality Engineer with three years of hands-on experience, complemented by an additional year in back-end development, I bring a unique blend of skills to ensure top-notch product quality and performance. My background in quality assurance has equipped me with a keen eye for detail and a deep understanding of testing methodologies, while my experience in back-end development has honed my technical expertise and problem-solving abilities. This combination allows me to bridge the gap between quality and development seamlessly, driving efficiency and excellence in every project I undertake.",
            "referencesAvailable":false,
            "references":[
                {
                    "name":"",
                    "company":"",
                    "title":"",
                    "email":"",
                    "phone":""
                }
            ],
            "links":{
                "facebook":"https://www.facebook.com/",
                "x":"https://www.twitter.com/",
                "instagram":"https://www.instagram.com/",
                "linkedin":"https://www.linkedin.com/in//",
                "youtube":"https://www.youtube.com",
                "youtubeWatch":["https://www.youtube.com/watch?v=","","","","","","",""]
            },
            "travel":[]
        }
};

export function getMetaData(x){
    fetchJSONData("../../saman.json"); 
    let returnData= x.includes("_")?{...myData2[x.substr(1,)].personal,...myData2[x.substr(1,)].links}:{...myData2[x]}
    return returnData 
}

function fetchJSONData(url) {
            fetch(url)
                .then(response => {
                    if (!response.ok) {
                        throw new Error(`HTTP error! Status: ${response.status}`);
                    }
                    return response.json();  
                })
                .then(data => {
                    myData=data
                })  
                .catch(error => console.error('Failed to fetch data:', error)); 
        }
        