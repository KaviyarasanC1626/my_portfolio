// ===============================================
// Navbar Scroll Effect and Active Link Highlighting
// ===============================================
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar")
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled")
  } else {
    navbar.classList.remove("scrolled")
  }

  // Update active navigation link based on scroll position
  const sections = document.querySelectorAll("section")
  const scrollPos = window.scrollY + 100

  sections.forEach((section) => {
    const sectionTop = section.offsetTop
    const sectionHeight = section.offsetHeight
    const sectionId = section.getAttribute("id")

    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
      document.querySelectorAll(".nav-link").forEach((link) => {
        link.classList.remove("active")
        if (link.getAttribute("href") === `#${sectionId}`) {
          link.classList.add("active")
        }
      })
    }
  })
})

// ===============================================
// Mobile Menu Toggle
// ===============================================
const hamburger = document.getElementById("hamburger")
const navMenu = document.getElementById("nav-menu")

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active")
  hamburger.classList.toggle("active")
})

// ===============================================
// Smooth Scrolling for Navigation Links
// ===============================================
const navLinks = document.querySelectorAll(".nav-link")

navLinks.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault()

    // Close mobile menu if open
    navMenu.classList.remove("active")
    hamburger.classList.remove("active")

    // Smooth scroll to section
    const targetId = this.getAttribute("href")
    const targetSection = document.querySelector(targetId)
    const offsetTop = targetSection.offsetTop - 70

    window.scrollTo({
      top: offsetTop,
      behavior: "smooth",
    })
  })
})

// ===============================================
// Section Scroll Animation with Intersection Observer
// ===============================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible")
      sectionObserver.unobserve(entry.target)
    }
  })
}, observerOptions)

// Observe all sections
document.querySelectorAll(".section").forEach((section) => {
  sectionObserver.observe(section)
})

// ===============================================
// Contact Form Validation and Submission
// ===============================================
const contactForm = document.getElementById("contact-form")
const formStatus = document.querySelector(".form-status")

// Real-time validation on input
const formInputs = contactForm.querySelectorAll("input, textarea")
formInputs.forEach((input) => {
  input.addEventListener("blur", function () {
    validateField(this)
  })

  input.addEventListener("input", function () {
    clearFieldError(this)
  })
})

function validateField(field) {
  const value = field.value.trim()
  const formGroup = field.parentElement
  const errorMessage = formGroup.querySelector(".error-message")

  let error = ""

  switch (field.id) {
    case "name":
      if (value === "") {
        error = "Name is required"
      } else if (value.length < 2) {
        error = "Name must be at least 2 characters"
      }
      break

    case "email":
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (value === "") {
        error = "Email is required"
      } else if (!emailRegex.test(value)) {
        error = "Please enter a valid email address"
      }
      break

    case "subject":
      if (value === "") {
        error = "Subject is required"
      } else if (value.length < 3) {
        error = "Subject must be at least 3 characters"
      }
      break

    case "message":
      if (value === "") {
        error = "Message is required"
      } else if (value.length < 10) {
        error = "Message must be at least 10 characters"
      }
      break
  }

  if (error) {
    formGroup.classList.add("error")
    errorMessage.textContent = error
    return false
  } else {
    formGroup.classList.remove("error")
    errorMessage.textContent = ""
    return true
  }
}

function clearFieldError(field) {
  const formGroup = field.parentElement
  const errorMessage = formGroup.querySelector(".error-message")
  formGroup.classList.remove("error")
  errorMessage.textContent = ""
}

// Form submission handler
contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  // Hide previous status messages
  formStatus.className = "form-status"

  // Validate all fields
  let isValid = true
  formInputs.forEach((input) => {
    if (!validateField(input)) {
      isValid = false
    }
  })

  if (isValid) {
    // Get form data
    const formData = {
      name: document.getElementById("name").value.trim(),
      email: document.getElementById("email").value.trim(),
      subject: document.getElementById("subject").value.trim(),
      message: document.getElementById("message").value.trim(),
    }

    // In a real application, you would send data to a server here
    console.log("Form submitted with data:", formData)

    // Show success message
    formStatus.textContent = "Thank you! Your message has been sent successfully."
    formStatus.classList.add("success")

    // Reset form
    contactForm.reset()

    // Hide success message after 5 seconds
    setTimeout(() => {
      formStatus.className = "form-status"
    }, 5000)
  } else {
    // Show error message
    formStatus.textContent = "Please fix the errors above and try again."
    formStatus.classList.add("error")

    // Hide error message after 5 seconds
    setTimeout(() => {
      formStatus.className = "form-status"
    }, 5000)
  }
})

// ===============================================
// Smooth Page Load Animation
// ===============================================
window.addEventListener("load", () => {
  document.body.style.opacity = "0"
  document.body.style.transition = "opacity 0.5s ease"

  setTimeout(() => {
    document.body.style.opacity = "1"
  }, 100)
})

// ===============================================
// Console Welcome Message
// ===============================================
console.log("%c👋 Welcome to Kaviyarasan C's Portfolio!", "color: #3b82f6; font-size: 20px; font-weight: bold;")
console.log("%cInterested in collaborating? Let's connect!", "color: #60a5fa; font-size: 14px;")