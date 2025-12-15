// Asumsi ada komponen/hook yang menyediakan 'loginForm' dan 'profileForm'

const FormDemo = () => {
  // Asumsi 'loginForm' memiliki:
  // - values: { rememberMe: boolean }
  // - setRememberMe: (key: string, value: any) => void
  const loginForm = {
    values: {
      rememberMe: false
    },
    // Ini mungkin adalah setValues dari suatu state hook
    setValues: (key, value) => console.log(`Login Form: Setting ${key} to ${value}`) 
  };
  
  // Asumsi 'profileForm' memiliki:
  // - values: { name: string, email: string, age: number }
  // - handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  const profileForm = {
    values: {
      name: 'John Doe',
      email: 'john.doe@example.com',
      age: 30
    },
    // Ini adalah handler perubahan input
    handleChange: (e) => console.log(`Profile Form: ${e.target.name} changed to ${e.target.value}`)
  };
  
  // Asumsi fungsi onSubmit
  const handleProfileSubmit = (e) => {
    e.preventDefault();
    console.log("Profile Form submitted!");
  };
  
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    console.log("Login Form submitted!");
  };

  return (
    <div>
      {/* --- Login Form --- */}
      <div className="form-group">
        <h3>Login Form</h3>
        <form onSubmit={handleLoginSubmit}>
          <input
            name="rememberMe"
            type="checkbox"
            checked={loginForm.values.rememberMe}
            onChange={(e) => loginForm.setValues('rememberMe', e.target.checked)}
          />
          <label>
            Remember me
          </label>

          <button type="submit">Login</button>
        </form>
      </div>
      
      {/* --- Profile Form --- */}
      <div className="form-group">
        <h3>Profile Form</h3>
        <form onSubmit={handleProfileSubmit}>
          <input
            name="name"
            placeholder="Name"
            value={profileForm.values.name}
            onChange={profileForm.handleChange}
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={profileForm.values.email}
            onChange={profileForm.handleChange}
          />
          <input
            name="age"
            type="number"
            placeholder="Age"
            value={profileForm.values.age}
            onChange={profileForm.handleChange}
          />

          <button type="submit">Save Profile</button>
        </form>
      </div>

      {/* --- Demo Note --- */}
      <div className="demo-note">
        <p>&#9989; Reusable form logic across multiple forms</p>
      </div>
    </div>
  );
};

export default FormDemo;