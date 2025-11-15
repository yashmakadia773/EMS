const employees = [ 
  {
    id: 1,
    firstname: "Rohan",
    email: "r@r.com",
    password: "123",
    tasks: [
      {
        title: "Update client database",
        description: "Add new client details to CRM.",
        date: "2025-11-04",
        category: "Data Entry",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Prepare sales report",
        description: "Summarize sales performance for Q3.",
        date: "2025-11-03",
        category: "Reporting",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Team meeting with manager",
        description: "Discuss next week's targets and feedback.",
        date: "2025-11-05",
        category: "Meeting",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      }
    ],
    taskNumbers: { active: 2, newTask: 1, completed: 1, failed: 0 }
  },
  {
    id: 2,
    firstname: "Priya",
    email: "employee2@example.com",
    password: "123",
    tasks: [
      {
        title: "Fix website bugs",
        description: "Resolve layout issues on the landing page.",
        date: "2025-11-02",
        category: "Development",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Create new API endpoint",
        description: "Develop and test API for user authentication.",
        date: "2025-11-06",
        category: "Backend",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Code review",
        description: "Review PRs submitted by teammates.",
        date: "2025-11-04",
        category: "Code Review",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Optimize images",
        description: "Reduce image sizes on product page.",
        date: "2025-11-05",
        category: "Frontend",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ],
    taskNumbers: { active: 2, newTask: 1, completed: 1, failed: 1 }
  },
  {
    id: 3,
    firstname: "Amit",
    email: "employee3@example.com",
    password: "123",
    tasks: [
      {
        title: "Design new logo",
        description: "Create a modern logo for marketing campaign.",
        date: "2025-11-03",
        category: "Design",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Prepare presentation slides",
        description: "For product launch event on Friday.",
        date: "2025-11-07",
        category: "Marketing",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Social media update",
        description: "Post daily updates on Twitter and LinkedIn.",
        date: "2025-11-05",
        category: "Social Media",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Email campaign draft",
        description: "Draft new email content for newsletter.",
        date: "2025-11-06",
        category: "Content",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ],
    taskNumbers: { active: 2, newTask: 1, completed: 1, failed: 0 }
  },
  {
    id: 4,
    firstname: "Neha",
    email: "employee4@example.com",
    password: "123",
    tasks: [
      {
        title: "Inventory check",
        description: "Cross-check stock levels with suppliers.",
        date: "2025-11-04",
        category: "Operations",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Vendor payment follow-up",
        description: "Confirm pending payment for October.",
        date: "2025-11-03",
        category: "Finance",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Expense report submission",
        description: "Submit weekly office expense report.",
        date: "2025-11-05",
        category: "Accounting",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Check equipment maintenance",
        description: "Inspect office printers and AC maintenance status.",
        date: "2025-11-06",
        category: "Maintenance",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ],
    taskNumbers: { active: 2, newTask: 1, completed: 1, failed: 1 }
  },
  {
    id: 5,
    firstname: "Arjun",
    email: "employee5@example.com",
    password: "123",
    tasks: [
      {
        title: "Customer feedback collection",
        description: "Call 10 customers to collect service feedback.",
        date: "2025-11-05",
        category: "Customer Service",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Product demo preparation",
        description: "Set up demo environment for client presentation.",
        date: "2025-11-07",
        category: "Demo",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Weekly report submission",
        description: "Prepare and submit weekly progress report.",
        date: "2025-11-04",
        category: "Reporting",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Training session attendance",
        description: "Attend online session on communication skills.",
        date: "2025-11-06",
        category: "Training",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Client email follow-up",
        description: "Follow up with client about proposal feedback.",
        date: "2025-11-05",
        category: "Communication",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ],
    taskNumbers: { active: 3, newTask: 1, completed: 1, failed: 0 }
  }
]

const admin = [
  {
    id: 1,
    firstname: "Karan",
    email: "admin@example.com",
    password: "123"
  }
]

export const setLocalStorage = () => {
  localStorage.setItem("employees", JSON.stringify(employees)) 
  localStorage.setItem("admin", JSON.stringify(admin)) 
}

export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem("employees"))
  const admin = JSON.parse(localStorage.getItem("admin"))
  return { employees, admin }
}
