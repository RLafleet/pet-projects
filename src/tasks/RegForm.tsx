import { useState } from "react"

type FormData = {
  name: string;
  email: string;
  role: string;
  agreeToTerms: boolean;
}

type FormErrors = Partial<Record<keyof FormData, string>>

const initialFormData: FormData = {
    name: "",
    email: "",
    role: "",
    agreeToTerms: false
  }

function App() {
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [errors, setErrors] = useState<FormErrors>({})

  const handleInputChange = (
      event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
    const { name, value } = event.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleCheckboxChange = (
      event: React.ChangeEvent<HTMLInputElement>
    ) => {
    const { name, checked } = event.target 
    
    setFormData((prev) => ({
      ...prev,
      [name]: checked,
    }))
  }

  const validateForm = (): FormErrors => {
    const newErrors: FormErrors = {}

    if (!formData.email.trim()){
      newErrors.email = "email is required"
    } else if (!formData.email.includes("@")) {
      newErrors.email = "email must contain @"
    }
    if (!formData.name.trim()) {
      newErrors.name= "name is required"
    }
    if (!formData.role) {
      newErrors.role= "Role is required"
    }
    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = "You must to agree the terms"
    }

    return newErrors
  }

  const handleSubmit = 
    (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const validationErrors = validateForm()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    console.log("Form submitted", formData)

    setFormData(initialFormData)
    setErrors({})
  }

  return (
    <form  onSubmit={handleSubmit}>
      <h2>Registration Form</h2>

      <div>
        <label>
          Name
        </label>
        <input 
          type="text" 
          value={formData.name}
          name="name"
          onChange={handleInputChange}
        />
        {errors.name &&  <p>{errors.name}</p>}
      </div>

      <div>
        <label>
          email
        </label>
        <input 
          type="email" 
          name="email"
          value={formData.email}
          onChange={handleInputChange}
        />
        {errors.email &&  <p>{errors.email}</p>}
      </div>

      <div>
        <label>
          role
        </label>
        <select 
          value={formData.role}
          name="role"
          onChange={handleInputChange}
          >
          <option value="">Select Role</option>
          <option value="frontend">frontend</option>
          <option value="backend">backend</option>
          <option value="fullstack">fullstack</option>
        </select>
        {errors.role &&  <p>{errors.role}</p>}
      </div>

      <div>
        <label>
          <input 
            type="checkbox" 
            name="agreeToTerms"
            checked={formData.agreeToTerms}
            onChange={handleCheckboxChange}
          />
           I agree to the terms
        </label>
        {errors.agreeToTerms &&  <p>{errors.agreeToTerms}</p>}
      </div>

      <button type="submit">Submit</button>
    </form>
  )

}

export default App;
