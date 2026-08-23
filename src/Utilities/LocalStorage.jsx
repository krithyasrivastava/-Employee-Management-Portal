import React from 'react'

const employees = [
  {
    id: 1,
    email: "employee1@gmail.com",
    name: "Shrey Srivastav",
    password: "123",

    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Design Login Page",
        taskDescription: "Create a responsive login page for the employee management system.",
        taskDate: "2026-08-05",
        category: "Development"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Create Navbar",
        taskDescription: "Build a responsive navigation bar using React and Tailwind CSS.",
        taskDate: "2026-08-04",
        category: "Frontend"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Setup React Project",
        taskDescription: "Initialize the React project and configure the required dependencies.",
        taskDate: "2026-08-01",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Fix API Bug",
        taskDescription: "Find and fix the issue causing incorrect employee data to load.",
        taskDate: "2026-07-30",
        category: "Bug Fixing"
      }
    ]
  },

  {
    id: 2,
    email: "employee2@gmail.com",
    name: "John Doe",
    password: "123",

    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Dashboard",
        taskDescription: "Develop the main employee dashboard with task statistics.",
        taskDate: "2026-08-06",
        category: "Frontend"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Task Card UI",
        taskDescription: "Design and implement reusable task cards for employees.",
        taskDate: "2026-08-04",
        category: "UI Design"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Create Employee Form",
        taskDescription: "Build a form for adding new employees to the system.",
        taskDate: "2026-08-02",
        category: "Development"
      }
    ]
  },

  {
    id: 3,
    email: "employee3@gmail.com",
    name: "Jane Smith",
    password: "123",

    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 2,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Database Integration",
        taskDescription: "Connect the application with the employee database.",
        taskDate: "2026-08-06",
        category: "Backend"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Create API Routes",
        taskDescription: "Create API routes for employee and task management.",
        taskDate: "2026-08-05",
        category: "Backend"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Authentication Setup",
        taskDescription: "Implement basic authentication for employees and admin.",
        taskDate: "2026-08-01",
        category: "Security"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Project Documentation",
        taskDescription: "Prepare documentation explaining the project structure.",
        taskDate: "2026-07-29",
        category: "Documentation"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Testing API",
        taskDescription: "Test all API endpoints and identify failed requests.",
        taskDate: "2026-07-28",
        category: "Testing"
      }
    ]
  },

  {
    id: 4,
    email: "employee4@gmail.com",
    name: "Michael Johnson",
    password: "123",

    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Build Profile Page",
        taskDescription: "Create an employee profile page showing personal and work details.",
        taskDate: "2026-08-06",
        category: "Frontend"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Responsive Design",
        taskDescription: "Make the employee dashboard responsive for different screen sizes.",
        taskDate: "2026-08-04",
        category: "UI Design"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Create Sidebar",
        taskDescription: "Develop a sidebar for navigating between dashboard sections.",
        taskDate: "2026-08-02",
        category: "Frontend"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Fix Mobile Layout",
        taskDescription: "Resolve layout issues appearing on mobile devices.",
        taskDate: "2026-07-31",
        category: "Bug Fixing"
      }
    ]
  },

  {
    id: 5,
    email: "employee5@gmail.com",
    name: "Emily Davis",
    password: "123",

    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 3,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Implement Search",
        taskDescription: "Add a search feature to find employees quickly.",
        taskDate: "2026-08-06",
        category: "Development"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Filter Employees",
        taskDescription: "Add filters based on department and employee status.",
        taskDate: "2026-08-05",
        category: "Frontend"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Create Employee Table",
        taskDescription: "Display all employees in a clean and responsive table.",
        taskDate: "2026-08-03",
        category: "UI Design"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Add Logout Function",
        taskDescription: "Implement logout functionality for employees and admin.",
        taskDate: "2026-08-01",
        category: "Authentication"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Fix Form Validation",
        taskDescription: "Fix validation errors in the employee creation form.",
        taskDate: "2026-07-29",
        category: "Bug Fixing"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Update README",
        taskDescription: "Update the project README with setup and usage instructions.",
        taskDate: "2026-07-27",
        category: "Documentation"
      }
    ]
  }
]


const admin = [
  {
    id: 1,
    email: "admin@gmail.com",
    name: "Admin User",
    password: "123"
  },
  {
    id: 2,
    email: "krithyasrivastava@gmail.com",
    name: "Krihya Srivastava",
    password: "123"
  },
  {
    id:3,
    email: "admin1@gmail.com",
    name: "Pragyan Srivastava",
    password:"123"
  }
]



export const setLocalStorage = () => {

    localStorage.setItem(
        "employees",
        JSON.stringify(employees)
    )

    localStorage.setItem(
        "admin",
        JSON.stringify(admin)
    )

}


export const getLocalStorage = () => {

    const employees = JSON.parse(
        localStorage.getItem("employees")
    )

    const admin = JSON.parse(
        localStorage.getItem("admin")
    )

    return {
        employees,
        admin
    }

}

