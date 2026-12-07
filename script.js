// =====================================================
// GOOGLE APPS SCRIPT URL
// =====================================================

var APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxBBDN4UwbnkmO26-y48f5wsVnHJJNR_LV4boTwlQ8t8Th-y3i0T1NPONY0bsJ-SUYGBQ/exec";


// =====================================================
// SURVEY QUESTION BANK
// =====================================================

const questionBank = [

    {
        id: "1",
        subQuestions: [
            {
                id: "1.1",
                image: "images/10M.png",
                context: "10-YEAR OLD MALE:",
                stem: "Based on the imaging, how would you classify the distal radius fracture morphology?",
                choices: ["Torus / Buckle fracture","Greenstick fracture","Non/minimally displaced Complete Fracture","Displaced Complete Fracture","Physeal Fracture (Salter-Harris)","No Acute Fracture Identified"]
            },
            {
                id: "1.2",
                stem: "Based on the clinical history and imaging findings, what are the preferred treatment at your institution? (select all that apply).",
                multi: true,
                choices: ["Removable brace","Cast (no reduction)","Closed reduction and casting in the ED","Closed reduction and casting in the OR","Closed reduction in the OR and pinning","Open reduction and internal fixation"]
            },
            {
                id: "1.3",
                image: "images/10M_6w.png",
                stem: "Review the 6-week follow-up wrist X-rays provided. The patient and parents are asking about returning to activities. What is your recommended plan?",
                choices: ["Continue current immobilization (cast/rigid brace) for another 3-4 weeks","Transition to removable splint for daily wear (restrict contact sports & high-risk play) for another 6 weeks","Can return to non-contact sports with a protective brace for 6 weeks","Full clearance: Can return to all activities and sports without limitations"]
            }
        ]
    },

    {
        id: "2",
        subQuestions: [
            {
                id: "2.1",
                image: "images/7M.png",
                context: "7-YEAR OLD MALE:",
                stem: "Based on the imaging, how would you classify the distal radius fracture morphology?",
                choices: ["Torus / Buckle fracture","Greenstick fracture","Non/minimally displaced Complete Fracture","Displaced Complete Fracture","Physeal Fracture (Salter-Harris)","No Acute Fracture Identified"]
            },
            {
                id: "2.2",
                stem: "Based on the clinical history and imaging findings, what are the preferred treatment at your institution? (select all that apply).",
                multi: true,
                choices: ["Removable brace","Cast (no reduction)","Closed reduction and casting in the ED","Closed reduction and casting in the OR","Closed reduction in the OR and pinning","Open reduction and internal fixation"]
            },
            {
                id: "2.3",
                image: "images/7M_6w.png",
                stem: "Review the 6-week follow-up wrist X-rays provided. The patient and parents are asking about returning to activities. What is your recommended plan?",
                choices: ["Continue current immobilization (cast/rigid brace) for another 3-4 weeks","Transition to removable splint for daily wear (restrict contact sports & high-risk play) for another 6 weeks","Can return to non-contact sports with a protective brace for 6 weeks","Full clearance: Can return to all activities and sports without limitations"]
            }
        ]
    },

    {
        id: "3",
        subQuestions: [
            {
                id: "3.1",
                image: "images/8M.png",
                context: "8-YEAR OLD MALE:",
                stem: "Based on the imaging, how would you classify the distal radius fracture morphology?",
                choices: ["Torus / Buckle fracture","Greenstick fracture","Non/minimally displaced Complete Fracture","Displaced Complete Fracture","Physeal Fracture (Salter-Harris)","No Acute Fracture Identified"]
            },
            {
                id: "3.2",
                stem: "Based on the clinical history and imaging findings, what are the preferred treatment at your institution? (select all that apply).",
                multi: true,
                choices: ["Removable brace","Cast (no reduction)","Closed reduction and casting in the ED","Closed reduction and casting in the OR","Closed reduction in the OR and pinning","Open reduction and internal fixation"]
            },
            {
                id: "3.3",
                image: "images/8M_6w.png",
                stem: "Review the 6-week follow-up wrist X-rays provided. The patient and parents are asking about returning to activities. What is your recommended plan?",
                choices: ["Continue current immobilization (cast/rigid brace) for another 3-4 weeks","Transition to removable splint for daily wear (restrict contact sports & high-risk play) for another 6 weeks","Can return to non-contact sports with a protective brace for 6 weeks","Full clearance: Can return to all activities and sports without limitations"]
            }
        ]
    },

    {
        id: "4",
        subQuestions: [
            {
                id: "4.1",
                image: "images/8M (2).png",
                context: "7-YEAR OLD MALE:",
                stem: "Based on the imaging, how would you classify the distal radius fracture morphology?",
                choices: ["Torus / Buckle fracture","Greenstick fracture","Non/minimally displaced Complete Fracture","Displaced Complete Fracture","Physeal Fracture (Salter-Harris)","No Acute Fracture Identified"]
            },
            {
                id: "4.2",
                stem: "Based on the clinical history and imaging findings, what are the preferred treatment at your institution? (select all that apply).",
                multi: true,
                choices: ["Removable brace","Cast (no reduction)","Closed reduction and casting in the ED","Closed reduction and casting in the OR","Closed reduction in the OR and pinning","Open reduction and internal fixation"]
            },
            {
                id: "4.3",
                image: "images/8M (2)_6w.png",
                stem: "Review the 6-week follow-up wrist X-rays provided. The patient and parents are asking about returning to activities. What is your recommended plan?",
                choices: ["Continue current immobilization (cast/rigid brace) for another 3-4 weeks","Transition to removable splint for daily wear (restrict contact sports & high-risk play) for another 6 weeks","Can return to non-contact sports with a protective brace for 6 weeks","Full clearance: Can return to all activities and sports without limitations"]
            }
        ]
    },

    {
        id: "5",
        subQuestions: [
            {
                id: "5.1",
                image: "images/12M.png",
                context: "12-YEAR OLD MALE:",
                stem: "Based on the imaging, how would you classify the distal radius fracture morphology?",
                choices: ["Torus / Buckle fracture","Greenstick fracture","Non/minimally displaced Complete Fracture","Displaced Complete Fracture","Physeal Fracture (Salter-Harris)","No Acute Fracture Identified"]
            },
            {
                id: "5.2",
                stem: "Based on the clinical history and imaging findings, what are the preferred treatment at your institution? (select all that apply).",
                multi: true,
                choices: ["Removable brace","Cast (no reduction)","Closed reduction and casting in the ED","Closed reduction and casting in the OR","Closed reduction in the OR and pinning","Open reduction and internal fixation"]
            },
            {
                id: "5.3",
                image: "images/12M_6w.png",
                stem: "Review the 6-week follow-up wrist X-rays provided. The patient and parents are asking about returning to activities. What is your recommended plan?",
                choices: ["Continue current immobilization (cast/rigid brace) for another 3-4 weeks","Transition to removable splint for daily wear (restrict contact sports & high-risk play) for another 6 weeks","Can return to non-contact sports with a protective brace for 6 weeks","Full clearance: Can return to all activities and sports without limitations"]
            }
        ]
    },

    {
        id: "6",
        subQuestions: [
            {
                id: "6.1",
                image: "images/7M (2).png",
                context: "7-YEAR OLD MALE:",
                stem: "Based on the imaging, how would you classify the distal radius fracture morphology?",
                choices: ["Torus / Buckle fracture","Greenstick fracture","Non/minimally displaced Complete Fracture","Displaced Complete Fracture","Physeal Fracture (Salter-Harris)","No Acute Fracture Identified"]
            },
            {
                id: "6.2",
                stem: "Based on the clinical history and imaging findings, what are the preferred treatment at your institution? (select all that apply).",
                multi: true,
                choices: ["Removable brace","Cast (no reduction)","Closed reduction and casting in the ED","Closed reduction and casting in the OR","Closed reduction in the OR and pinning","Open reduction and internal fixation"]
            },
            {
                id: "6.3",
                image: "images/7M (2)_6w.png",
                stem: "Review the 6-week follow-up wrist X-rays provided. The patient and parents are asking about returning to activities. What is your recommended plan?",
                choices: ["Continue current immobilization (cast/rigid brace) for another 3-4 weeks","Transition to removable splint for daily wear (restrict contact sports & high-risk play) for another 6 weeks","Can return to non-contact sports with a protective brace for 6 weeks","Full clearance: Can return to all activities and sports without limitations"]
            }
        ]
    },

    {
        id: "7",
        subQuestions: [
            {
                id: "7.1",
                image: "images/9M.png",
                context: "9-YEAR OLD MALE:",
                stem: "Based on the imaging, how would you classify the distal radius fracture morphology?",
                choices: ["Torus / Buckle fracture","Greenstick fracture","Non/minimally displaced Complete Fracture","Displaced Complete Fracture","Physeal Fracture (Salter-Harris)","No Acute Fracture Identified"]
            },
            {
                id: "7.2",
                stem: "Based on the clinical history and imaging findings, what are the preferred treatment at your institution? (select all that apply).",
                multi: true,
                choices: ["Removable brace","Cast (no reduction)","Closed reduction and casting in the ED","Closed reduction and casting in the OR","Closed reduction in the OR and pinning","Open reduction and internal fixation"]
            },
            {
                id: "7.3",
                image: "images/9M_6w.png",
                stem: "Review the 6-week follow-up wrist X-rays provided. The patient and parents are asking about returning to activities. What is your recommended plan?",
                choices: ["Continue current immobilization (cast/rigid brace) for another 3-4 weeks","Transition to removable splint for daily wear (restrict contact sports & high-risk play) for another 6 weeks","Can return to non-contact sports with a protective brace for 6 weeks","Full clearance: Can return to all activities and sports without limitations"]
            }
        ]
    },

    {
        id: "8",
        subQuestions: [
            {
                id: "8.1",
                image: "images/11F.png",
                context: "11-YEAR OLD FEMALE:",
                stem: "Based on the imaging, how would you classify the distal radius fracture morphology?",
                choices: ["Torus / Buckle fracture","Greenstick fracture","Non/minimally displaced Complete Fracture","Displaced Complete Fracture","Physeal Fracture (Salter-Harris)","No Acute Fracture Identified"]
            },
            {
                id: "8.2",
                stem: "Based on the clinical history and imaging findings, what are the preferred treatment at your institution? (select all that apply).",
                multi: true,
                choices: ["Removable brace","Cast (no reduction)","Closed reduction and casting in the ED","Closed reduction and casting in the OR","Closed reduction in the OR and pinning","Open reduction and internal fixation"]
            },
            {
                id: "8.3",
                image: "images/11F_REDUCTION.png",
                stem: "Based on the following image, is this an acceptable reduction?",
                choices: ["Yes","No"]
            },
            {
                id: "8.4",
                image: "images/11F_6w.png",
                stem: "Review the 6-week follow-up wrist X-rays provided. The patient and parents are asking about returning to activities. What is your recommended plan?",
                choices: ["Continue current immobilization (cast/rigid brace) for another 3-4 weeks","Transition to removable splint for daily wear (restrict contact sports & high-risk play) for another 6 weeks","Can return to non-contact sports with a protective brace for 6 weeks","Full clearance: Can return to all activities and sports without limitations"]
            }
        ]
    },

    {
        id: "9",
        subQuestions: [
            {
                id: "9.1",
                image: "images/8M (3).png",
                context: "8-YEAR OLD MALE:",
                stem: "Based on the imaging, how would you classify the distal radius fracture morphology?",
                choices: ["Torus / Buckle fracture","Greenstick fracture","Non/minimally displaced Complete Fracture","Displaced Complete Fracture","Physeal Fracture (Salter-Harris)","No Acute Fracture Identified"]
            },
            {
                id: "9.2",
                stem: "Based on the clinical history and imaging findings, what are the preferred treatment at your institution? (select all that apply).",
                multi: true,
                choices: ["Removable brace","Cast (no reduction)","Closed reduction and casting in the ED","Closed reduction and casting in the OR","Closed reduction in the OR and pinning","Open reduction and internal fixation"]
            },
            {
                id: "9.3",
                image: "images/8M (3)_reduction.png",
                stem: "Based on the following image, is this an acceptable reduction?",
                choices: ["Yes","No"]
            },
            {
                id: "9.4",
                image: "images/8M (3)_6w.png",
                stem: "Review the 6-week follow-up wrist X-rays provided. The patient and parents are asking about returning to activities. What is your recommended plan?",
                choices: ["Continue current immobilization (cast/rigid brace) for another 3-4 weeks","Transition to removable splint for daily wear (restrict contact sports & high-risk play) for another 6 weeks","Can return to non-contact sports with a protective brace for 6 weeks","Full clearance: Can return to all activities and sports without limitations"]
            }
        ]
    },

    {
        id: "10",
        subQuestions: [
            {
                id: "10.1",
                image: "images/5M.png",
                context: "5-YEAR OLD MALE:",
                stem: "Based on the imaging, how would you classify the distal radius fracture morphology?",
                choices: ["Torus / Buckle fracture","Greenstick fracture","Non/minimally displaced Complete Fracture","Displaced Complete Fracture","Physeal Fracture (Salter-Harris)","No Acute Fracture Identified"]
            },
            {
                id: "10.2",
                stem: "Based on the clinical history and imaging findings, what are the preferred treatment at your institution? (select all that apply).",
                multi: true,
                choices: ["Removable brace","Cast (no reduction)","Closed reduction and casting in the ED","Closed reduction and casting in the OR","Closed reduction in the OR and pinning","Open reduction and internal fixation"]
            },
            {
                id: "10.3",
                image: "images/5M_reduction.png",
                stem: "Based on the following image, is this an acceptable reduction?",
                choices: ["Yes","No"]
            }
        ]
    },

    {
        id: "11",
        subQuestions: [
            {
                id: "11.1",
                image: "images/15M.png",
                context: "15-YEAR OLD MALE:",
                stem: "Based on the imaging, how would you classify the distal radius fracture morphology?",
                choices: ["Torus / Buckle fracture","Greenstick fracture","Non/minimally displaced Complete Fracture","Displaced Complete Fracture","Physeal Fracture (Salter-Harris)","No Acute Fracture Identified"]
            },
            {
                id: "11.2",
                stem: "Based on the clinical history and imaging findings, what are the preferred treatment at your institution? (select all that apply).",
                multi: true,
                choices: ["Removable brace","Cast (no reduction)","Closed reduction and casting in the ED","Closed reduction and casting in the OR","Closed reduction in the OR and pinning","Open reduction and internal fixation"]
            },
            {
                id: "11.3",
                image: "images/15M_6w.png",
                stem: "Review the 6-week follow-up wrist X-rays provided. The patient and parents are asking about returning to activities. What is your recommended plan?",
                choices: ["Continue current immobilization (cast/rigid brace) for another 3-4 weeks","Transition to removable splint for daily wear (restrict contact sports & high-risk play) for another 6 weeks","Can return to non-contact sports with a protective brace for 6 weeks","Full clearance: Can return to all activities and sports without limitations"]
            }
        ]
    },

    {
        id: "12",
        subQuestions: [
            {
                id: "12.1",
                image: "images/6F (2).png",
                context: "6-YEAR OLD FEMALE:",
                stem: "Based on the imaging, how would you classify the distal radius fracture morphology?",
                choices: ["Torus / Buckle fracture","Greenstick fracture","Non/minimally displaced Complete Fracture","Displaced Complete Fracture","Physeal Fracture (Salter-Harris)","No Acute Fracture Identified"]
            },
            {
                id: "12.2",
                stem: "Based on the clinical history and imaging findings, what are the preferred treatment at your institution? (select all that apply).",
                multi: true,
                choices: ["Removable brace","Cast (no reduction)","Closed reduction and casting in the ED","Closed reduction and casting in the OR","Closed reduction in the OR and pinning","Open reduction and internal fixation"]
            },
            {
                id: "12.3",
                image: "images/6F (2)_5m.png",
                stem: "Review the 5-month follow-up wrist X-rays provided. The patient and parents are asking about returning to activities. What is your recommended plan?",
                choices: ["Continue current immobilization (cast/rigid brace) for another 3-4 weeks","Transition to removable splint for daily wear (restrict contact sports & high-risk play) for another 6 weeks","Can return to non-contact sports with a protective brace for 6 weeks","Full clearance: Can return to all activities and sports without limitations"]
            }
        ]
    },

    {
        id: "13",
        subQuestions: [
            {
                id: "13.1",
                image: "images/15M (2).png",
                context: "11-YEAR OLD FEMALE:",
                stem: "Based on the imaging, how would you classify the distal radius fracture morphology?",
                choices: ["Torus / Buckle fracture","Greenstick fracture","Non/minimally displaced Complete Fracture","Displaced Complete Fracture","Physeal Fracture (Salter-Harris)","No Acute Fracture Identified"]
            },
            {
                id: "13.2",
                stem: "Based on the clinical history and imaging findings, what are the preferred treatment at your institution? (select all that apply).",
                multi: true,
                choices: ["Removable brace","Cast (no reduction)","Closed reduction and casting in the ED","Closed reduction and casting in the OR","Closed reduction in the OR and pinning","Open reduction and internal fixation"]
            },
            {
                id: "13.3",
                image: "images/15M (2)_reduction.png",
                stem: "Based on the following image, is this an acceptable reduction?",
                choices: ["Yes","No"]
            },
            {
                id: "13.4",
                image: "images/15M (2)_7m.png",
                stem: "Review the 7-month follow-up wrist X-rays provided. The patient and parents are asking about returning to activities. What is your recommended plan?",
                choices: ["Continue current immobilization (cast/rigid brace) for another 3-4 weeks","Transition to removable splint for daily wear (restrict contact sports & high-risk play) for another 6 weeks","Can return to non-contact sports with a protective brace for 6 weeks","Full clearance: Can return to all activities and sports without limitations"]
            }
        ]
    },

    {
        id: "14",
        subQuestions: [
            {
                id: "14.1",
                image: "images/5M (2).png",
                context: "5-YEAR OLD MALE:",
                stem: "Based on the imaging, how would you classify the distal radius fracture morphology?",
                choices: ["Torus / Buckle fracture","Greenstick fracture","Non/minimally displaced Complete Fracture","Displaced Complete Fracture","Physeal Fracture (Salter-Harris)","No Acute Fracture Identified"]
            },
            {
                id: "14.2",
                stem: "Based on the clinical history and imaging findings, what are the preferred treatment at your institution? (select all that apply).",
                multi: true,
                choices: ["Removable brace","Cast (no reduction)","Closed reduction and casting in the ED","Closed reduction and casting in the OR","Closed reduction in the OR and pinning","Open reduction and internal fixation"]
            },
            {
                id: "14.3",
                image: "images/5M (2)_reduction.png",
                stem: "Based on the following image, is this an acceptable reduction?",
                choices: ["Yes","No"]
            },
            {
                id: "14.4",
                image: "images/5M (2)_8w.png",
                stem: "Review the 8-week follow-up wrist X-rays provided. The patient and parents are asking about returning to activities. What is your recommended plan?",
                choices: ["Continue current immobilization (cast/rigid brace) for another 3-4 weeks","Transition to removable splint for daily wear (restrict contact sports & high-risk play) for another 6 weeks","Can return to non-contact sports with a protective brace for 6 weeks","Full clearance: Can return to all activities and sports without limitations"]
            }
        ]
    },

    {
        id: "15",
        subQuestions: [
            {
                id: "15.1",
                image: "images/4M.png",
                context: "4-YEAR OLD MALE:",
                stem: "Based on the imaging, how would you classify the distal radius fracture morphology?",
                choices: ["Torus / Buckle fracture","Greenstick fracture","Non/minimally displaced Complete Fracture","Displaced Complete Fracture","Physeal Fracture (Salter-Harris)","No Acute Fracture Identified"]
            },
            {
                id: "15.2",
                stem: "Based on the clinical history and imaging findings, what are the preferred treatment at your institution? (select all that apply).",
                multi: true,
                choices: ["Removable brace","Cast (no reduction)","Closed reduction and casting in the ED","Closed reduction and casting in the OR","Closed reduction in the OR and pinning","Open reduction and internal fixation"]
            },
            {
                id: "15.3",
                image: "images/4M_reduction.png",
                stem: "Based on the following image, is this an acceptable reduction?",
                choices: ["Yes","No"]
            },
            {
                id: "15.4",
                image: "images/4M_8w.png",
                stem: "Review the 8-week follow-up wrist X-rays provided. The patient and parents are asking about returning to activities. What is your recommended plan?",
                choices: ["Continue current immobilization (cast/rigid brace) for another 3-4 weeks","Transition to removable splint for daily wear (restrict contact sports & high-risk play) for another 6 weeks","Can return to non-contact sports with a protective brace for 6 weeks","Full clearance: Can return to all activities and sports without limitations"]
            }
        ]
    },

    {
        id: "16",
        subQuestions: [
            {
                id: "16.1",
                image: "images/7F.png",
                context: "7-YEAR OLD FEMALE:",
                stem: "Based on the imaging, how would you classify the distal radius fracture morphology?",
                choices: ["Torus / Buckle fracture","Greenstick fracture","Non/minimally displaced Complete Fracture","Displaced Complete Fracture","Physeal Fracture (Salter-Harris)","No Acute Fracture Identified"]
            },
            {
                id: "16.2",
                stem: "Based on the clinical history and imaging findings, what are the preferred treatment at your institution? (select all that apply).",
                multi: true,
                choices: ["Removable brace","Cast (no reduction)","Closed reduction and casting in the ED","Closed reduction and casting in the OR","Closed reduction in the OR and pinning","Open reduction and internal fixation"]
            },
            {
                id: "16.3",
                image: "images/7F_reduction.png",
                stem: "Based on the following image, is this an acceptable reduction?",
                choices: ["Yes","No"]
            },
            {
                id: "16.4",
                image: "images/7F_6m.png",
                stem: "Review the 6-month follow-up wrist X-rays provided. The patient and parents are asking about returning to activities. What is your recommended plan?",
                choices: ["Continue current immobilization (cast/rigid brace) for another 3-4 weeks","Transition to removable splint for daily wear (restrict contact sports & high-risk play) for another 6 weeks","Can return to non-contact sports with a protective brace for 6 weeks","Full clearance: Can return to all activities and sports without limitations"]
            }
        ]
    },

    {
        id: "17",
        subQuestions: [
            {
                id: "17.1",
                image: "images/12M (2).png",
                context: "12-YEAR OLD MALE:",
                stem: "Based on the imaging, how would you classify the distal radius fracture morphology?",
                choices: ["Torus / Buckle fracture","Greenstick fracture","Non/minimally displaced Complete Fracture","Displaced Complete Fracture","Physeal Fracture (Salter-Harris)","No Acute Fracture Identified"]
            },
            {
                id: "17.2",
                stem: "Based on the clinical history and imaging findings, what are the preferred treatment at your institution? (select all that apply).",
                multi: true,
                choices: ["Removable brace","Cast (no reduction)","Closed reduction and casting in the ED","Closed reduction and casting in the OR","Closed reduction in the OR and pinning","Open reduction and internal fixation"]
            },
            {
                id: "17.3",
                image: "images/12M (2)_reduction.png",
                stem: "Based on the following image, is this an acceptable reduction?",
                choices: ["Yes","No"]
            },
            {
                id: "17.4",
                image: "images/12M (2)_3m.png",
                stem: "Review the 3-month follow-up wrist X-rays provided. The patient and parents are asking about returning to activities. What is your recommended plan?",
                choices: ["Continue current immobilization (cast/rigid brace) for another 3-4 weeks","Transition to removable splint for daily wear (restrict contact sports & high-risk play) for another 6 weeks","Can return to non-contact sports with a protective brace for 6 weeks","Full clearance: Can return to all activities and sports without limitations"]
            }
        ]
    },

    {
        id: "18",
        subQuestions: [
            {
                id: "18.1",
                image: "images/6F (3).png",
                context: "6-YEAR OLD FEMALE:",
                stem: "Based on the imaging, how would you classify the distal radius fracture morphology?",
                choices: ["Torus / Buckle fracture","Greenstick fracture","Non/minimally displaced Complete Fracture","Displaced Complete Fracture","Physeal Fracture (Salter-Harris)","No Acute Fracture Identified"]
            },
            {
                id: "18.2",
                stem: "Based on the clinical history and imaging findings, what are the preferred treatment at your institution? (select all that apply).",
                multi: true,
                choices: ["Removable brace","Cast (no reduction)","Closed reduction and casting in the ED","Closed reduction and casting in the OR","Closed reduction in the OR and pinning","Open reduction and internal fixation"]
            },
            {
                id: "18.3",
                image: "images/6F (3)_reduction.png",
                stem: "Based on the following image, is this an acceptable reduction?",
                choices: ["Yes","No"]
            },
            {
                id: "18.4",
                image: "images/6F (3)_6w.png",
                stem: "Review the 6-week follow-up wrist X-rays provided. The patient and parents are asking about returning to activities. What is your recommended plan?",
                choices: ["Continue current immobilization (cast/rigid brace) for another 3-4 weeks","Transition to removable splint for daily wear (restrict contact sports & high-risk play) for another 6 weeks","Can return to non-contact sports with a protective brace for 6 weeks","Full clearance: Can return to all activities and sports without limitations"]
            }
        ]
    },

    {
        id: "19",
        subQuestions: [
            {
                id: "19.1",
                image: "images/11M.png",
                context: "11-YEAR OLD MALE:",
                stem: "Based on the imaging, how would you classify the distal radius fracture morphology?",
                choices: ["Torus / Buckle fracture","Greenstick fracture","Non/minimally displaced Complete Fracture","Displaced Complete Fracture","Physeal Fracture (Salter-Harris)","No Acute Fracture Identified"]
            },
            {
                id: "19.2",
                stem: "Based on the clinical history and imaging findings, what are the preferred treatment at your institution? (select all that apply).",
                multi: true,
                choices: ["Removable brace","Cast (no reduction)","Closed reduction and casting in the ED","Closed reduction and casting in the OR","Closed reduction in the OR and pinning","Open reduction and internal fixation"]
            },
            {
                id: "19.3",
                image: "images/11M_reduction.png",
                stem: "Based on the following image, is this an acceptable reduction?",
                choices: ["Yes","No"]
            },
            {
                id: "19.4",
                image: "images/11M_3m.png",
                stem: "Review the 3-month follow-up wrist X-rays provided. The patient and parents are asking about returning to activities. What is your recommended plan?",
                choices: ["Continue current immobilization (cast/rigid brace) for another 3-4 weeks","Transition to removable splint for daily wear (restrict contact sports & high-risk play) for another 6 weeks","Can return to non-contact sports with a protective brace for 6 weeks","Full clearance: Can return to all activities and sports without limitations"]
            }
        ]
    },

    {
        id: "20",
        subQuestions: [
            {
                id: "20.1",
                image: "images/4M (2).png",
                context: "4-YEAR OLD MALE:",
                stem: "Based on the imaging, how would you classify the distal radius fracture morphology?",
                choices: ["Torus / Buckle fracture","Greenstick fracture","Non/minimally displaced Complete Fracture","Displaced Complete Fracture","Physeal Fracture (Salter-Harris)","No Acute Fracture Identified"]
            },
            {
                id: "20.2",
                stem: "Based on the clinical history and imaging findings, what are the preferred treatment at your institution? (select all that apply).",
                multi: true,
                choices: ["Removable brace","Cast (no reduction)","Closed reduction and casting in the ED","Closed reduction and casting in the OR","Closed reduction in the OR and pinning","Open reduction and internal fixation"]
            },
            {
                id: "20.3",
                image: "images/4M (2)_reduction.png",
                stem: "Based on the following image, is this an acceptable reduction?",
                choices: ["Yes","No"]
            },
            {
                id: "20.4",
                image: "images/4M (2)_5m.png",
                stem: "Review the 5-month follow-up wrist X-rays provided. The patient and parents are asking about returning to activities. What is your recommended plan?",
                choices: ["Continue current immobilization (cast/rigid brace) for another 3-4 weeks","Transition to removable splint for daily wear (restrict contact sports & high-risk play) for another 6 weeks","Can return to non-contact sports with a protective brace for 6 weeks","Full clearance: Can return to all activities and sports without limitations"]
            }
        ]
    }

];


// =====================================================
// GLOBAL STATE
// =====================================================

var currentQuestionIndex = 0;
var selectedAnswers = {};
var questionStartTime = null;
var surveyResponses = [];
var participantInfo = {};


// =====================================================
// WAIT FOR PAGE TO LOAD
// =====================================================

document.addEventListener("DOMContentLoaded", function () {

    document.getElementById("begin-survey-button")
        .addEventListener("click", function () {
            showPage("consent-page");
        });

    document.getElementById("consent-next-button")
        .addEventListener("click", function () {
            showPage("demographics-page");
        });

    document.getElementById("begin-survey-button-2")
        .addEventListener("click", function () {
            startSurvey();
        });

    document.getElementById("institution")
        .addEventListener("change", function () {
            if (this.value === "Other") {
                document.getElementById("other-institution-group").style.display = "block";
            } else {
                document.getElementById("other-institution-group").style.display = "none";
                document.getElementById("other-institution").value = "";
            }
        });

    document.getElementById("role")
        .addEventListener("change", function () {
            document.getElementById("attending-fields").style.display = "none";
            document.getElementById("pa-np-fields").style.display = "none";
            document.getElementById("medical-student-fields").style.display = "none";
            document.getElementById("resident-fields").style.display = "none";
            if (this.value === "Attending")
                document.getElementById("attending-fields").style.display = "block";
            if (this.value === "Physician Assistant" || this.value === "Nurse Practitioner")
                document.getElementById("pa-np-fields").style.display = "block";
            if (this.value === "Medical Student")
                document.getElementById("medical-student-fields").style.display = "block";
            if (this.value === "Resident")
                document.getElementById("resident-fields").style.display = "block";
        });

    document.getElementById("demographics-next-button")
        .addEventListener("click", function () {

            var valid = true;
            if (document.getElementById("participant-email").value.trim() === "") valid = false;
            if (document.getElementById("institution").value === "") valid = false;
            if (document.getElementById("institution").value === "Other" &&
                document.getElementById("other-institution").value.trim() === "") valid = false;
            if (document.getElementById("role").value === "") valid = false;
            if (document.getElementById("role").value === "Attending" &&
                document.getElementById("years-experience").value === "") valid = false;
            if ((document.getElementById("role").value === "Physician Assistant" ||
                 document.getElementById("role").value === "Nurse Practitioner") &&
                document.getElementById("pa-np-years-experience").value === "") valid = false;
            if (document.getElementById("role").value === "Medical Student" &&
                document.getElementById("medical-student-year").value === "") valid = false;
            if (document.getElementById("role").value === "Resident" &&
                document.getElementById("resident-year").value === "") valid = false;

            if (!valid) {
                document.getElementById("demographics-error").style.display = "block";
                return;
            }

            var role = document.getElementById("role").value;
            var yearsExp = "";
            if (role === "Attending")
                yearsExp = document.getElementById("years-experience").value;
            if (role === "Physician Assistant" || role === "Nurse Practitioner")
                yearsExp = document.getElementById("pa-np-years-experience").value;

            var fellowship = "";
            if (role === "Attending") {
                var checked = document.querySelectorAll('input[name="fellowship"]:checked');
                var fellowshipValues = [];
                for (var i = 0; i < checked.length; i++) {
                    fellowshipValues.push(checked[i].value);
                }
                fellowship = fellowshipValues.join(", ");
            }

            participantInfo = {
                name:        document.getElementById("participant-name").value.trim(),
                email:       document.getElementById("participant-email").value.trim(),
                institution: document.getElementById("institution").value,
                role:        role,
                yearsExp:    yearsExp,
                fellowship:  fellowship
            };

            document.getElementById("demographics-error").style.display = "none";
            showPage("instructions-page");
        });
});


// =====================================================
// SHOW PAGE
// =====================================================

function showPage(pageId) {
    var pages = document.querySelectorAll(".page");
    pages.forEach(function (page) { page.classList.remove("active"); });
    document.getElementById(pageId).classList.add("active");
    window.scrollTo(0, 0);
}


// =====================================================
// START SURVEY
// =====================================================

var activeQuestions = [];

function shuffleArray(array) {
    var shuffled = array.slice();
    for (var i = shuffled.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = shuffled[i];
        shuffled[i] = shuffled[j];
        shuffled[j] = temp;
    }
    return shuffled;
}

function startSurvey() {
    currentQuestionIndex = 0;
    selectedAnswers = {};
    surveyResponses = [];
    activeQuestions = shuffleArray(questionBank).slice(0, 10);
    showPage("survey-question-page");
    renderQuestion();
}


// =====================================================
// RENDER QUESTION
// =====================================================

function renderQuestion() {

    var question = activeQuestions[currentQuestionIndex];
    var isGrouped = question.subQuestions !== undefined;
    var container = document.getElementById("survey-question-container");

    selectedAnswers = {};
    container.innerHTML = "";

    if (isGrouped) {
        for (var i = 0; i < question.subQuestions.length; i++) {
            container.appendChild(buildBlock(question.subQuestions[i], true, currentQuestionIndex + 1, i + 1));
        }
    } else {
        container.appendChild(buildBlock(question, false, currentQuestionIndex + 1, null));
    }

    var progress = Math.round(((currentQuestionIndex + 1) / activeQuestions.length) * 100);
    var progressDiv = document.createElement("div");
    progressDiv.className = "survey-progress-container";
    progressDiv.innerHTML =
        '<div class="progress-bar-wrapper">' +
            '<div class="survey-progress-bar" style="width:' + progress + '%"></div>' +
        '</div>' +
        '<span class="survey-progress-text">' + progress + '%</span>';
    container.appendChild(progressDiv);

    questionStartTime = performance.now();
}


// =====================================================
// BUILD A QUESTION BLOCK
// =====================================================

function buildBlock(q, showLabel, questionNumber, subNumber) {

    var block = document.createElement("div");
    block.className = "sub-question-block";

    if (showLabel) {
        var label = document.createElement("h3");
        label.className = "sub-question-label";
        label.textContent = questionNumber + "." + subNumber;
        block.appendChild(label);
    }

    if (q.context) {
        var context = document.createElement("p");
        context.className = "question-context";
        context.textContent = q.context;
        block.appendChild(context);
    }

    var stem = document.createElement("p");
    stem.className = "question-stem";
    stem.textContent = q.stem;
    block.appendChild(stem);

    if (q.image) {
        var imgDiv = document.createElement("div");
        imgDiv.className = "question-image-container";
        var img = document.createElement("img");
        img.src = q.image;
        img.alt = "Radiographic image for survey question";
        imgDiv.appendChild(img);
        block.appendChild(imgDiv);
    }

    var grid = document.createElement("div");
    grid.className = "answer-grid";

    function goToNext(answerGrid) {
        var blocks = document.querySelectorAll(".sub-question-block");
        var currentBlock = answerGrid.closest(".sub-question-block");
        var blockIndex = Array.prototype.indexOf.call(blocks, currentBlock);
        var nextBlock = blocks[blockIndex + 1];
        if (nextBlock) {
            setTimeout(function () {
                nextBlock.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 200);
        } else {
            setTimeout(function () { handleNext(); }, 600);
        }
    }

    if (q.multi) {
        (function (questionId, choices, answerGrid) {
            selectedAnswers[questionId] = [];
            var continueBtn = document.createElement("button");
            continueBtn.type = "button";
            continueBtn.className = "primary-button multi-continue-button";
            continueBtn.textContent = "Continue";
            continueBtn.disabled = true;
            continueBtn.style.opacity = "0.5";
            continueBtn.style.marginTop = "16px";

            for (var i = 0; i < choices.length; i++) {
                (function (index) {
                    var btn = document.createElement("button");
                    btn.className = "answer-choice";
                    btn.type = "button";
                    btn.textContent = choices[index];
                    btn.addEventListener("click", function () {
                        var arr = selectedAnswers[questionId];
                        var pos = arr.indexOf(index);
                        if (pos === -1) {
                            arr.push(index);
                            btn.classList.add("selected");
                        } else {
                            arr.splice(pos, 1);
                            btn.classList.remove("selected");
                        }
                        continueBtn.disabled = arr.length === 0;
                        continueBtn.style.opacity = arr.length === 0 ? "0.5" : "1";
                    });
                    answerGrid.appendChild(btn);
                })(i);
            }
            continueBtn.addEventListener("click", function () {
                if (selectedAnswers[questionId].length === 0) { return; }
                goToNext(answerGrid);
            });
            block.appendChild(grid);
            block.appendChild(continueBtn);
        })(q.id, q.choices, grid);
        return block;
    }

    (function (questionId, choices, answerGrid) {
        for (var i = 0; i < choices.length; i++) {
            (function (index) {
                var btn = document.createElement("button");
                btn.className = "answer-choice";
                btn.type = "button";
                btn.textContent = choices[index];
                btn.addEventListener("click", function () {
                    var allBtns = answerGrid.querySelectorAll(".answer-choice");
                    for (var j = 0; j < allBtns.length; j++) {
                        allBtns[j].classList.remove("selected");
                    }
                    btn.classList.add("selected");
                    selectedAnswers[questionId] = index;

                    var blocks = document.querySelectorAll(".sub-question-block");
                    var currentBlock = answerGrid.closest(".sub-question-block");
                    var blockIndex = Array.prototype.indexOf.call(blocks, currentBlock);
                    var nextBlock = blocks[blockIndex + 1];

                    if (nextBlock) {
                        setTimeout(function () {
                            nextBlock.scrollIntoView({ behavior: "smooth", block: "start" });
                        }, 200);
                    } else {
                        setTimeout(function () {
                            handleNext();
                        }, 600);
                    }
                });
                answerGrid.appendChild(btn);
            })(i);
        }
    })(q.id, q.choices, grid);

    block.appendChild(grid);
    return block;
}


// =====================================================
// HANDLE NEXT
// =====================================================

function handleNext() {

    var question = activeQuestions[currentQuestionIndex];
    var isGrouped = question.subQuestions !== undefined;

    if (isGrouped) {
        for (var i = 0; i < question.subQuestions.length; i++) {
            var sa = selectedAnswers[question.subQuestions[i].id];
            if (sa === undefined || (Array.isArray(sa) && sa.length === 0)) {
                return;
            }
        }
    } else {
        if (selectedAnswers[question.id] === undefined) {
            return;
        }
    }

    var timeSeconds = Number(((performance.now() - questionStartTime) / 1000).toFixed(2));
    var presentedQuestionNumber = currentQuestionIndex + 1;

    if (isGrouped) {
        for (var i = 0; i < question.subQuestions.length; i++) {
            var sub = question.subQuestions[i];
            surveyResponses.push({
                presentedAs:    "Q" + presentedQuestionNumber + "." + (i + 1),
                questionId:     sub.id,
                selectedAnswer: Array.isArray(selectedAnswers[sub.id])
                                    ? selectedAnswers[sub.id].slice().sort(function (a, b) { return a - b; })
                                        .map(function (k) { return sub.choices[k]; }).join("; ")
                                    : sub.choices[selectedAnswers[sub.id]],
                timeSeconds:    timeSeconds
            });
        }
    } else {
        surveyResponses.push({
            presentedAs:    "Q" + presentedQuestionNumber,
            questionId:     question.id,
            selectedAnswer: question.choices[selectedAnswers[question.id]],
            timeSeconds:    timeSeconds
        });
    }

    if (currentQuestionIndex === activeQuestions.length - 1) {
        submitToGoogleSheets();
    } else {
        var container = document.getElementById("survey-question-container");
        container.style.transition = "opacity 0.3s ease";
        container.style.opacity = "0";
        setTimeout(function () {
            currentQuestionIndex++;
            renderQuestion();
            window.scrollTo(0, 0);
            container.style.opacity = "1";
        }, 300);
    }
}


// =====================================================
// SUBMIT TO GOOGLE SHEETS
// =====================================================

function submitToGoogleSheets() {

    showPage("completion-page");

    var payload = {
        name:        participantInfo.name,
        email:       participantInfo.email,
        institution: participantInfo.institution,
        role:        participantInfo.role,
        yearsExp:    participantInfo.yearsExp,
        fellowship:  participantInfo.fellowship,
        responses:   surveyResponses
    };

    console.log("Submitting:", payload);

    fetch(APPS_SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify(payload)
    })
    .then(function (res) { return res.json(); })
    .then(function (data) {
        console.log("Saved successfully:", data);
    })
    .catch(function (err) {
        console.error("Save failed:", err);
    });
}
