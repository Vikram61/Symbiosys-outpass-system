
import React from 'react'
import {Route, Routes } from 'react-router-dom'
import Login from './pages/Login';
import EmployeeDashboard from './pages/employee/EmployeeDashboard';
import HrDashboard from './pages/hr/HrDashboard';
import TeamLeadDashboard from './pages/teamLead/TeamLeadDashboard';
import './bootstrap-5.3.8-dist/css/bootstrap.css';
import './bootstrap.css'
import ProtectedRoute from './routes/ProtectedRoute';
import OutpassForm from './components/OutpassForm';
const App = () => {
  return (
   
      <Routes>
         <Route  path="/" element={<Login/>} />
         <Route  path="/employee" element={
          <ProtectedRoute role="employee">
            <EmployeeDashboard/>
          </ProtectedRoute>} />
         <Route  path="/teamLead" element={
          <ProtectedRoute role="teamLead">
            <TeamLeadDashboard/>
          </ProtectedRoute> } />
         <Route  path="/hr" element={
          <ProtectedRoute role="hr">
            <HrDashboard/>
          </ProtectedRoute>} />
          <Route path="/outpass/new" element={<OutpassForm />} />
      </Routes>
    
  )
}

export default App
