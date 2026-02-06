import React, { useEffect, useState } from 'react'
import { createEmployee, getEmployee, updateEmployee } from '../services/EmployeeService'
import { useNavigate, useParams }  from 'react-router-dom'


const EmployeeComponent = () => {
    
    const [firstName, setFirstName] = useState('')
    const [lastName,setLastName] = useState('')
    const [email, setEmail] = useState('')
    const [apiError, setApiError] = useState('')

    const {id} = useParams();
    const [errors,setErrors] = useState({
      firstName:'',
      lastName:'',
      email:''
    })
    
    useEffect(() => {
      if(id){
        getEmployee(id).then((response) =>{
          setFirstName(response.data.firstName);
          setLastName(response.data.lastName);
          setEmail(response.data.email);
        }).catch(error => {
          console.error(error);
        })
      }
    }, [id])

    const navigator = useNavigate();

    function handleFirstName(e){
        setFirstName(e.target.value);
    }
    function handleLastName(e){
        setLastName(e.target.value);
    }
    function handleEmail(e){
        setEmail(e.target.value);
    }

    function validateform(){
      let valid = true;

      const errorsCopy = {... errors}//spread{...}is used to copy one object to another 

      if (firstName.trim()){
        errorsCopy.firstName='';
      } else {
        errorsCopy.firstName = 'First name is required';
        valid = false;
      }

      if (lastName.trim()){
        errorsCopy.lastName ='';
      } else {
        errorsCopy.lastName = 'last name is required';
        valid = false;
      }
      if (email.trim()){
        errorsCopy.email='';
      } else {
        errorsCopy.email= 'email is required';
        valid = false; 
      }
      setErrors(errorsCopy);

      return valid;
    }
    
    function saveOrUpdateEmployee(e){
      e.preventDefault();
      if (validateform()===true){
      const employee = {firstName, lastName, email};

      
      if(id){
            updateEmployee(id, employee).then((response)=>{
              console.log(response.data);
              navigator('/employees');
            }).catch(errors =>{
              console.error(errors);

            })
            
      } else {
        createEmployee(employee).then((response)=>{
        setApiError('');
        navigator('/employees');
      }).catch((error)=>{
         console.log(error);
      });

      }
      
      
    }
      
    }
    

    function pagetitle(){
      if (id){
        return <h2 className='text-center'>Update Employee</h2>
      } else {
        return <h2 className='text-center'>Add Employee</h2>
      }
    }
  

  return (
    <div className='container'>
      <br></br>
        <div className='row'>
            <div className='card'>
                {
                    pagetitle()
                }
                <div className='card-body'>
                  <form>
                    <div className='form-group mb-2'>
                      <label className='form-label'>First Name</label>
                      <input
                            type='text'
                            placeholder='Enter Employee First Name'
                            name='firstName'
                            value={firstName}
                            className={`form-control ${errors.firstName?`is-invalid`:``}`}
                            onChange={handleFirstName}
                          >
                      </input>
                      {errors.firstName && <div className='invalid-feedback'>{ errors.firstName}</div>}
                    </div>
                      <div className='form-group mb-2'>
                      <label className='form-label'>Last Name</label>
                      <input
                            type='text'
                            placeholder='Enter Employee Last Name'
                            name='LastName'
                            value={lastName}
                            className={`form-control ${errors.lastName?`is-invalid`:``}`}
                            onChange={handleLastName}
                          >      
                      </input>
                      {errors.lastName && <div className='invalid-feedback'>{ errors.lastName}</div>}
                    </div>
                    <div className='form-group mb-2'>
                      <label className='form-label'>Email</label>
                      <input
                            type='text'
                            placeholder='Enter Employee Last Name'
                            name='Email'
                            value={email}
                            className={`form-control ${errors.email?`is-invalid`:``}`}
                            onChange={handleEmail}
                          >      
                          </input>
                      {errors.email && <div className='invalid-feedback'>{ errors.email}</div>}
                  
                    </div>
                    <button className='btn btn-success' onClick={saveOrUpdateEmployee}>Submit</button>
                  </form>
                  {apiError.length>0 && <p className='text-danger'>{apiError}</p>}
                </div>
            </div>
        </div>
    </div>
  );
}

export default EmployeeComponent;