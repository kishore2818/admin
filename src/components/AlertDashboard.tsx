


// import React, { useState, useRef, useEffect } from 'react';

// const AlertDashboard: React.FC = () => {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [agentMessageVisible, setAgentMessageVisible] = useState(false);
//   const [agentMessage, setAgentMessage] = useState('');
//   const [activeAlert, setActiveAlert] = useState('missing-person-alert');
//   const [showMissingPersonDetails, setShowMissingPersonDetails] = useState(false);
//   const [showConfirmation, setShowConfirmation] = useState({ visible: false, message: '' });
//   const [showCriticalAlert, setShowCriticalAlert] = useState(true);
//   const [showAgentPopup, setShowAgentPopup] = useState(false);

//   const agentImageWrapperRef = useRef<HTMLDivElement>(null);
//   const agentMessageRef = useRef<HTMLDivElement>(null);

//   // Mobile Menu Toggle
//   const toggleMobileMenu = () => {
//     setMobileMenuOpen(!mobileMenuOpen);
//   };

//   // Function to create ripple effect
//   const createRipple = (event: React.MouseEvent) => {
//     if (!agentImageWrapperRef.current) return;

//     const ripple = document.createElement('span');
//     const rect = agentImageWrapperRef.current.getBoundingClientRect();
//     const size = Math.max(rect.width, rect.height);
//     const x = event.clientX - rect.left - size / 2;
//     const y = event.clientY - rect.top - size / 2;

//     ripple.style.width = ripple.style.height = size + 'px';
//     ripple.style.left = x + 'px';
//     ripple.style.top = y + 'px';
//     ripple.classList.add('ripple');

//     agentImageWrapperRef.current.appendChild(ripple);

//     setTimeout(() => {
//       ripple.remove();
//     }, 600);
//   };

//   // Function to show agent message
//   const showAgentMessage = (message: string) => {
//     setAgentMessage(message);
//     setAgentMessageVisible(true);

//     // Auto-hide the message after 5 seconds
//     setTimeout(() => {
//       setAgentMessageVisible(false);
//     }, 5000);
//   };

//   // Function to show confirmation message
//   const showConfirmationMessage = (message: string) => {
//     setShowConfirmation({ visible: true, message });
//     setTimeout(() => {
//       setShowConfirmation({ visible: false, message: '' });
//     }, 3000);
//   };

//   // Function to advance to next alert
//   const advanceToNextAlert = (nextAlert: string) => {
//     setActiveAlert(nextAlert);

//     // Scroll to the new active alert
//     setTimeout(() => {
//       const nextAlertElement = document.getElementById(nextAlert);
//       if (nextAlertElement) {
//         nextAlertElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
//       }
//     }, 500);
//   };

//   // Function to scroll to specific alert
//   const scrollToAlert = (alertId: string) => {
//     setActiveAlert(alertId);
//     const alertElement = document.getElementById(alertId);
//     if (alertElement) {
//       alertElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
//     }
//   };

//   // Toggle missing person details popup
//   const toggleMissingPersonDetails = () => {
//     setShowMissingPersonDetails(!showMissingPersonDetails);
//   };

//   // Function to close critical alert notification
//   const handleCloseCriticalAlert = () => {
//     setShowCriticalAlert(false);
//     showConfirmationMessage("Critical alert dismissed");
//   };

//   // Function to handle critical alert view details
//   const handleCriticalAlert = () => {
//     scrollToAlert('missing-person-alert');
//     showAgentMessage("Navigating to critical missing person alert. Please review the details.");
//     setShowCriticalAlert(false);
//   };

//   // Toggle agent popup
//   const toggleAgentPopup = () => {
//     setShowAgentPopup(!showAgentPopup);
//     if (!showAgentPopup) {
//       showAgentMessage("Hello! I'm SHREE BOT, your security assistant. How can I help you today?");
//     }
//   };

//   // Event handlers for proceed buttons
//   const handleProceed1 = () => {
//     createRipple({ clientX: 60, clientY: 60 } as React.MouseEvent);
//     showAgentMessage("We will take care of your child. Our team is already searching the area and we'll find them soon.");
//     showConfirmationMessage("Missing person case has been escalated to security team");

//     setTimeout(() => {
//       advanceToNextAlert('crowd-activity-alert');
//     }, 2000);
//   };

//   const handleProceed2 = () => {
//     createRipple({ clientX: 60, clientY: 60 } as React.MouseEvent);
//     showAgentMessage("High crowd area detected by camera 5. Dispatching additional security personnel.");
//     showConfirmationMessage("Security team dispatched to manage crowd");

//     setTimeout(() => {
//       advanceToNextAlert('suspicious-activity-alert');
//     }, 2000);
//   };

//   const handleProceed3 = () => {
//     createRipple({ clientX: 60, clientY: 60 } as React.MouseEvent);
//     showAgentMessage("Suspicious activity confirmed. Security team dispatched to investigate unattended object.");
//     showConfirmationMessage("Security team investigating suspicious object");

//     setTimeout(() => {
//       advanceToNextAlert('schedule-update-alert');
//     }, 2000);
//   };

//   const handleProceed4 = () => {
//     createRipple({ clientX: 60, clientY: 60 } as React.MouseEvent);
//     showAgentMessage("Schedule update acknowledged. All display boards and announcements have been updated.");
//     showConfirmationMessage("Schedule updates applied successfully");
//   };

//   // Button handlers for alert actions - UPDATED TO NAVIGATE
//   const handleAlertAllSecurity = () => {
//     showConfirmationMessage("All security teams have been alerted");
//     showAgentMessage("All security teams notified. Coordinating search efforts across all temple areas.");
    
//     setTimeout(() => {
//       advanceToNextAlert('crowd-activity-alert');
//     }, 2000);
//   };

//   const handleBroadcastAnnouncement = () => {
//     showConfirmationMessage("Public announcement broadcasted");
//     showAgentMessage("Announcement made across all temple speakers. Visitors are being informed about the situation.");
    
//     setTimeout(() => {
//       advanceToNextAlert('crowd-activity-alert');
//     }, 2000);
//   };

//   const handleMarkResolved = () => {
//     showConfirmationMessage("Alert marked as resolved");
//     showAgentMessage("Great work! The alert has been resolved successfully.");
    
//     setTimeout(() => {
//       advanceToNextAlert('crowd-activity-alert');
//     }, 2000);
//   };

//   const handleDispatchSecurity = () => {
//     showConfirmationMessage("Security team dispatched");
//     showAgentMessage("Security team is en route to the location. ETA: 2 minutes.");
    
//     setTimeout(() => {
//       advanceToNextAlert('suspicious-activity-alert');
//     }, 2000);
//   };

//   const handleViewVideo = () => {
//     showConfirmationMessage("Opening camera footage...");
//     showAgentMessage("Accessing live camera feed. Analyzing footage for additional details.");
    
//     setTimeout(() => {
//       advanceToNextAlert('suspicious-activity-alert');
//     }, 2000);
//   };

//   const handleFalsePositive = () => {
//     showConfirmationMessage("Reported as false positive");
//     showAgentMessage("Alert marked as false positive. System learning from this feedback.");
    
//     setTimeout(() => {
//       advanceToNextAlert('suspicious-activity-alert');
//     }, 2000);
//   };

//   const handleAcknowledge = () => {
//     showConfirmationMessage("Update acknowledged");
//     showAgentMessage("Schedule update acknowledged. Team members have been notified.");
    
//     setTimeout(() => {
//       // Since this is the last alert, show completion message
//       showAgentMessage("All alerts have been processed successfully. Great work!");
//     }, 2000);
//   };

//   const handleBroadcastUpdate = () => {
//     showConfirmationMessage("Schedule update broadcasted");
//     showAgentMessage("Schedule changes broadcasted to all display boards and visitor apps.");
    
//     setTimeout(() => {
//       // Since this is the last alert, show completion message
//       showAgentMessage("All alerts have been processed successfully. Great work!");
//     }, 2000);
//   };

//   // Handle emergency broadcast
//   const handleEmergencyBroadcast = () => {
//     showConfirmationMessage("Emergency broadcast initiated");
//     showAgentMessage("Emergency broadcast sent to all security teams and temple staff.");
//   };

//   // Handle alert all teams
//   const handleAlertAllTeams = () => {
//     showConfirmationMessage("All teams alerted");
//     showAgentMessage("All security and response teams have been notified of the situation.");
//   };

//   // Handle view analytics
//   const handleViewAnalytics = () => {
//     showConfirmationMessage("Opening analytics dashboard");
//     showAgentMessage("Accessing system analytics and performance metrics.");
//   };

//   // Handle cancel button for each alert
//   const handleCancel1 = () => {
//     showConfirmationMessage("Action cancelled");
//     showAgentMessage("Cancelled current action. Moving to next alert.");
    
//     setTimeout(() => {
//       advanceToNextAlert('crowd-activity-alert');
//     }, 2000);
//   };

//   const handleCancel2 = () => {
//     showConfirmationMessage("Action cancelled");
//     showAgentMessage("Cancelled current action. Moving to next alert.");
    
//     setTimeout(() => {
//       advanceToNextAlert('suspicious-activity-alert');
//     }, 2000);
//   };

//   const handleCancel3 = () => {
//     showConfirmationMessage("Action cancelled");
//     showAgentMessage("Cancelled current action. Moving to next alert.");
    
//     setTimeout(() => {
//       advanceToNextAlert('schedule-update-alert');
//     }, 2000);
//   };

//   const handleCancel4 = () => {
//     showConfirmationMessage("Action cancelled");
//     showAgentMessage("Cancelled current action. All alerts processed.");
    
//     setTimeout(() => {
//       showAgentMessage("All alerts have been processed. Dashboard is up to date.");
//     }, 2000);
//   };

//   // Check if alert is active
//   const isAlertActive = (alertId: string) => {
//     return activeAlert === alertId ? 'active' : 'inactive';
//   };

//   return (
//     <div className="alert-dashboard">
//       {/* Enhanced Agent Section */}
//       <div className="agent-container">
//         <div
//           className="agent-image-wrapper"
//           id="agent-image-wrapper"
//           ref={agentImageWrapperRef}
//           onClick={(e) => {
//             createRipple(e);
//             toggleAgentPopup();
//           }}
//         >
//           <div className="circle-wave">
//             <img
//               src="/src/components/assets/agent.jpg"
//               alt="Security Agent"
//               className="agent-image"
//               onError={(e) => {
//                 const target = e.target as HTMLImageElement;
//                 target.onerror = null;
//                 target.src = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80';
//               }}
//             />
//             <div className="wave wave-1"></div>
//             <div className="wave wave-2"></div>
//             <div className="wave wave-3"></div>
//           </div>
//           <div className="energy-ring ring-1"></div>
//           <div className="energy-ring ring-2"></div>
//           <div className="energy-ring ring-3"></div>
//           <div className="energy-pulse"></div>
//         </div>
//         <div className="agent-status">Online</div>
//       </div>

//       {/* Agent Message Popup - Now only shows when agent is clicked */}
//       {showAgentPopup && (
//         <div
//           className="agent-message-popup show"
//           id="agent-message"
//           ref={agentMessageRef}
//         >
//           <div className="message-header">
//             <img
//               src="/src/components/assets/agent.jpg"
//               alt="Security Agent"
//               className="agent-avatar-small"
//               onError={(e) => {
//                 const target = e.target as HTMLImageElement;
//                 target.onerror = null;
//                 target.src = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80';
//               }}
//             />
//             <span className="agent-name">SHREE BOT</span>
//             <button 
//               className="close-popup-btn"
//               onClick={() => setShowAgentPopup(false)}
//             >
//               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
//               </svg>
//             </button>
//           </div>
//           <div className="message-content" id="agent-message-content">
//             {agentMessage || "Hello! I'm SHREE BOT, your security assistant. How can I help you today?"}
//           </div>
//           <div className="message-actions">
//             <button className="message-action-btn" onClick={() => showAgentMessage("I can help you manage alerts, coordinate security teams, and provide real-time updates. What would you like to do?")}>
//               What can you do?
//             </button>
//             <button className="message-action-btn" onClick={() => showAgentMessage("I'm monitoring all security systems, AI detections, and team activities in real-time. Everything is running smoothly.")}>
//               System Status
//             </button>
//             <button className="message-action-btn" onClick={() => showAgentMessage("You can click any action button in the alerts to proceed. I'll guide you through each step and provide recommendations.")}>
//               How to use
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Confirmation Message */}
//       <div className={`confirmation-message ${showConfirmation.visible ? 'show' : ''}`}>
//         <div className="confirmation-content">
//           <svg className="confirmation-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
//           </svg>
//           <span>{showConfirmation.message}</span>
//         </div>
//       </div>

//       {/* Critical Alert Notification */}
//       {showCriticalAlert && (
//         <div className="critical-alert-notification" id="critical-alert-notification">
//           <div className="critical-alert-content">
//             <div className="flex items-start gap-3">
//               <div className="critical-alert-icon">
//                 <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
//                 </svg>
//               </div>
//               <div className="critical-alert-details">
//                 <div className="critical-alert-header">
//                   <h3 className="critical-alert-title">Critical Alert</h3>
//                   <button className="critical-alert-close" onClick={handleCloseCriticalAlert}>
//                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
//                     </svg>
//                   </button>
//                 </div>
//                 <p className="critical-alert-message">Missing Person: Dhamo in Main Block - Immediate action required</p>
//                 <div className="critical-alert-actions">
//                   <button className="critical-alert-btn-primary" onClick={handleCriticalAlert}>View Details</button>
//                   <button className="critical-alert-btn-secondary" onClick={handleCloseCriticalAlert}>Dismiss</button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Missing Person Details Popup */}
//       <div className={`details-popup ${showMissingPersonDetails ? 'show' : ''}`}>
//         <div className="details-popup-content">
//           <div className="details-popup-header">
//             <h3>Missing Person Details</h3>
//             <button className="close-btn" onClick={toggleMissingPersonDetails}>
//               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
//               </svg>
//             </button>
//           </div>
//           <div className="details-popup-body">
//             <div className="detail-section">
//               <h4>Personal Information</h4>
//               <div className="detail-grid">
//                 <div className="detail-item">
//                   <strong>Full Name:</strong> Dhamo Kumar
//                 </div>
//                 <div className="detail-item">
//                   <strong>Age:</strong> 8 years
//                 </div>
//                 <div className="detail-item">
//                   <strong>Height:</strong> 4.2 feet
//                 </div>
//                 <div className="detail-item">
//                   <strong>Weight:</strong> 35 kg
//                 </div>
//               </div>
//             </div>
//             <div className="detail-section">
//               <h4>Last Seen</h4>
//               <div className="detail-grid">
//                 <div className="detail-item">
//                   <strong>Location:</strong> Main Temple Block, Near Sanctum
//                 </div>
//                 <div className="detail-item">
//                   <strong>Time:</strong> 3:00 PM (2 hours ago)
//                 </div>
//                 <div className="detail-item">
//                   <strong>With:</strong> Was with family group
//                 </div>
//               </div>
//             </div>
//             <div className="detail-section">
//               <h4>Clothing Description</h4>
//               <div className="detail-grid">
//                 <div className="detail-item">
//                   <strong>Shirt:</strong> White cotton shirt with blue stripes
//                 </div>
//                 <div className="detail-item">
//                   <strong>Pants:</strong> Black formal pants
//                 </div>
//                 <div className="detail-item">
//                   <strong>Footwear:</strong> Brown sandals
//                 </div>
//                 <div className="detail-item">
//                   <strong>Accessories:</strong> Black spectacles, Silver bracelet on right wrist
//                 </div>
//               </div>
//             </div>
//             <div className="detail-section">
//               <h4>Additional Information</h4>
//               <div className="detail-grid">
//                 <div className="detail-item">
//                   <strong>Medical Conditions:</strong> None
//                 </div>
//                 <div className="detail-item">
//                   <strong>Contact Person:</strong> Father - Raj Kumar (9876543210)
//                 </div>
//                 <div className="detail-item">
//                   <strong>Special Notes:</strong> Speaks Tamil and English, Shy personality
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//         <div className="details-popup-overlay" onClick={toggleMissingPersonDetails}></div>
//       </div>

//       {/* Header */}
//       <header className="header">
//         <div className="header-container">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-3">
//               {/* Mobile Menu Button */}
//               <button
//                 id="mobile-menu-button"
//                 className="mobile-menu-button"
//                 onClick={toggleMobileMenu}
//               >
//                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
//                 </svg>
//               </button>

//               <div className="logo-icon">
//                 <img
//                   src="/src/components/assets/logo.jpg"
//                   alt="Temple Management Logo"
//                   onError={(e) => {
//                     const target = e.target as HTMLImageElement;
//                     target.onerror = null;
//                     target.style.display = 'none';
//                   }}
//                 />
//               </div>
//               <div>
//                 <h1 className="header-title">SHREE BOT</h1>
//                 <p className="header-subtitle">Click any action button to solve problems and navigate</p>
//               </div>
//             </div>
//             <div className="header-actions">
//               <button className="notification-btn" onClick={handleCriticalAlert}>
//                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
//                 </svg>
//                 <span className="notification-dot"></span>
//               </button>
//               <div className="user-profile">
//                 <div className="user-avatar">
//                   A
//                 </div>
//                 <span className="user-name">Admin</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* Mobile Menu */}
//       <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`} id="mobile-menu">
//         <div className="mobile-menu-header">
//           <div className="flex items-center gap-3">
//             <div className="logo-icon">
//               <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
//               </svg>
//             </div>
//             <div>
//               <h2 className="mobile-menu-title">SHREE BOT</h2>
//               <p className="mobile-menu-subtitle">Click any action button to solve</p>
//             </div>
//           </div>
//         </div>
//         <div className="mobile-menu-content">
//           <h3 className="mobile-menu-section-title">Navigation</h3>
//           <ul className="mobile-menu-list">
//             <li><a href="#" className="mobile-menu-link active">Dashboard</a></li>
//             <li><a href="#" className="mobile-menu-link">Alerts</a></li>
//             <li><a href="#" className="mobile-menu-link">Cameras</a></li>
//             <li><a href="#" className="mobile-menu-link">Teams</a></li>
//             <li><a href="#" className="mobile-menu-link">Reports</a></li>
//           </ul>

//           <h3 className="mobile-menu-section-title">Quick Actions</h3>
//           <div className="mobile-menu-actions">
//             <button className="mobile-action-btn emergency" onClick={handleEmergencyBroadcast}>
//               <i className="fas fa-broadcast-tower"></i>
//               Emergency Broadcast
//             </button>
//             <button className="mobile-action-btn alert" onClick={handleAlertAllTeams}>
//               <i className="fas fa-users"></i>
//               Alert All Teams
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Overlay for mobile menu */}
//       <div
//         className={`overlay ${mobileMenuOpen ? 'active' : ''}`}
//         id="overlay"
//         onClick={toggleMobileMenu}
//       ></div>

//       {/* Main Content */}
//       <main className="main-content">
//         {/* Mobile Quick Stats */}
//         <div className="mobile-stats">
//           <div className="stats-card">
//             <div className="flex justify-between items-center mb-3">
//               <h3 className="stats-title">Quick Stats</h3>
//               <span className="stats-update">Updated just now</span>
//             </div>
//             <div className="stats-grid-mobile">
//               <div className="stat-item critical">
//                 <p className="stat-label">Critical</p>
//                 <p className="stat-value">2</p>
//               </div>
//               <div className="stat-item high">
//                 <p className="stat-label">High</p>
//                 <p className="stat-value">5</p>
//               </div>
//               <div className="stat-item medium">
//                 <p className="stat-label">Medium</p>
//                 <p className="stat-value">8</p>
//               </div>
//               <div className="stat-item response">
//                 <p className="stat-label">Response</p>
//                 <p className="stat-value">4.2m</p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Stats Overview */}
//         <div className="stats-overview">
//           <div className="stat-card">
//             <div className="stat-card-content">
//               <div>
//                 <p className="stat-card-label">Critical Alerts</p>
//                 <p className="stat-card-value">2</p>
//               </div>
//               <div className="stat-icon critical">
//                 <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
//                 </svg>
//               </div>
//             </div>
//           </div>

//           <div className="stat-card">
//             <div className="stat-card-content">
//               <div>
//                 <p className="stat-card-label">High Priority</p>
//                 <p className="stat-card-value">5</p>
//               </div>
//               <div className="stat-icon high">
//                 <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
//                 </svg>
//               </div>
//             </div>
//           </div>

//           <div className="stat-card">
//             <div className="stat-card-content">
//               <div>
//                 <p className="stat-card-label">Medium Priority</p>
//                 <p className="stat-card-value">8</p>
//               </div>
//               <div className="stat-icon medium">
//                 <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
//                 </svg>
//               </div>
//             </div>
//           </div>

//           <div className="stat-card">
//             <div className="stat-card-content">
//               <div>
//                 <p className="stat-card-label">Avg Response Time</p>
//                 <p className="stat-card-value">4.2m</p>
//               </div>
//               <div className="stat-icon response">
//                 <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
//                 </svg>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="content-grid">
//           {/* Alert Center (Main Column) */}
//           <div className="alert-center">
//             {/* Missing Person Alert */}
//             <div className={`alert-card critical-alert ${isAlertActive('missing-person-alert')}`} id="missing-person-alert">
//               <div className="alert-card-content">
//                 <div className="alert-header">
//                   <div className="alert-badge-container">
//                     <span className="alert-badge critical">CRITICAL</span>
//                     <h3 className="alert-title">Missing Person Alert</h3>
//                   </div>
//                   <span className="alert-time">2 mins ago</span>
//                 </div>

//                 <div className="alert-body">
//                   <div className="alert-image">
//                     <img
//                       src="/src/components/assets/anna.png"
//                       alt="Missing person: Dhamo, last seen wearing a blue shirt and white dhoti"
//                       onError={(e) => {
//                         const target = e.target as HTMLImageElement;
//                         target.onerror = null;
//                         target.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80';
//                       }}
//                       className="w-full h-32 object-cover rounded-lg"
//                     />
//                   </div>
//                   <div className="alert-details">
//                     <div className="details-grid">
//                       <p className="detail-item"><strong>Name:</strong> Dhamo</p>
//                       <p className="detail-item"><strong>Last Seen:</strong> Main Block</p>
//                       <p className="detail-item"><strong>Time:</strong> 3.00 PM</p>
//                       <p className="detail-item"><strong>Clothing:</strong> white shirt,black pant,specs</p>
//                     </div>
//                     <div className="alert-status">
//                       <span className="status-badge searching">
//                         <span className="status-dot"></span>
//                         Searching
//                       </span>
//                       <span className="assigned-team">Assigned to: Security Team A</span>
//                     </div>
//                   </div>
//                 </div>

//                 {/* AI Suggestions Section */}
//                 <div className="ai-suggestions">
//                   <div className="ai-suggestions-header">
//                     <div className="ai-icon">
//                       <i className="fas fa-robot text-xs"></i>
//                     </div>
//                     <h4 className="ai-suggestions-title">AI Recommendations</h4>
//                   </div>
//                   <ul className="ai-suggestions-list">
//                     <li className="ai-suggestion-item">
//                       <div className="suggestion-bullet"></div>
//                       <p className="suggestion-text">Deploy additional security personnel to Gate 2 area for immediate search</p>
//                     </li>
//                     <li className="ai-suggestion-item">
//                       <div className="suggestion-bullet"></div>
//                       <p className="suggestion-text">Check CCTV footage from cameras near Gate 2 for last known location</p>
//                     </li>
//                     <li className="ai-suggestion-item">
//                       <div className="suggestion-bullet"></div>
//                       <p className="suggestion-text">Send public announcement with person description to all temple areas</p>
//                     </li>
//                     <li className="ai-suggestion-item">
//                       <div className="suggestion-bullet"></div>
//                       <p className="suggestion-text">Coordinate with local authorities if person is not found within 15 minutes</p>
//                     </li>
//                   </ul>
//                   <div className="ai-action-buttons">
//                     <button className="ai-action-btn proceed" onClick={handleProceed1}>Proceed</button>
//                     <button className="ai-action-btn manage" onClick={handleCancel1}>Cancel</button>
//                   </div>
//                 </div>

//                 <div className="alert-actions">
//                   <button className="action-btn primary critical" onClick={handleAlertAllSecurity}>Alert All Security</button>
//                   <button className="action-btn primary high" onClick={handleBroadcastAnnouncement}>Broadcast Announcement</button>
//                   <button className="action-btn secondary" onClick={toggleMissingPersonDetails}>View Details</button>
//                   <button className="action-btn primary success" onClick={handleMarkResolved}>Mark Resolved</button>
//                 </div>
//               </div>
//             </div>

//             {/* AI Detection Alerts */}
//             <div className={`alert-card high-alert ${isAlertActive('crowd-activity-alert')}`} id="crowd-activity-alert">
//               <div className="alert-card-content">
//                 <div className="alert-header">
//                   <div className="alert-badge-container">
//                     <span className="alert-badge high">HIGH</span>
//                     <h3 className="alert-title">AI Detection: Crowd Activity</h3>
//                   </div>
//                   <span className="alert-time">5 mins ago</span>
//                 </div>

//                 <div className="alert-body">
//                   <div className="alert-details">
//                     <div className="details-list">
//                       <p className="detail-item"><strong>Location:</strong> Main Entrance Queue</p>
//                       <p className="detail-item"><strong>Crowd Density:</strong> 85% capacity</p>
//                       <p className="detail-item"><strong>Estimated Wait:</strong> 45 minutes</p>
//                       <p className="detail-item"><strong>Threat Level:</strong> <span className="threat-high">7/10</span></p>
//                     </div>
//                   </div>
//                   <div className="alert-image">
//                     <img
//                       src="/src/components/assets/crowd.png"
//                       alt="Crowded entrance area showing queue"
//                       onError={(e) => {
//                         const target = e.target as HTMLImageElement;
//                         target.onerror = null;
//                         target.src = 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80';
//                       }}
//                     />
//                   </div>
//                 </div>

//                 {/* AI Suggestions Section */}
//                 <div className="ai-suggestions">
//                   <div className="ai-suggestions-header">
//                     <div className="ai-icon">
//                       <i className="fas fa-robot text-xs"></i>
//                     </div>
//                     <h4 className="ai-suggestions-title">AI Recommendations</h4>
//                   </div>
//                   <ul className="ai-suggestions-list">
//                     <li className="ai-suggestion-item">
//                       <div className="suggestion-bullet"></div>
//                       <p className="suggestion-text">Dispatch security team to investigate the unattended object immediately</p>
//                     </li>
//                     <li className="ai-suggestion-item">
//                       <div className="suggestion-bullet"></div>
//                       <p className="suggestion-text">Review camera footage to identify who left the object</p>
//                     </li>
//                     <li className="ai-suggestion-item">
//                       <div className="suggestion-bullet"></div>
//                       <p className="suggestion-text">Consider temporarily restricting access to the shrine area</p>
//                     </li>
//                     <li className="ai-suggestion-item">
//                       <div className="suggestion-bullet"></div>
//                       <p className="suggestion-text">Prepare emergency protocols in case object poses a threat</p>
//                     </li>
//                   </ul>
//                   <div className="ai-action-buttons">
//                     <button className="ai-action-btn proceed" onClick={handleProceed2}>Proceed</button>
//                     <button className="ai-action-btn manage" onClick={handleCancel2}>Cancel</button>
//                   </div>
//                 </div>

//                 <div className="alert-actions">
//                   <button className="action-btn primary high" onClick={handleDispatchSecurity}>Dispatch Security</button>
//                   <button className="action-btn secondary" onClick={handleViewVideo}>View Video</button>
//                   <button className="action-btn secondary" onClick={handleFalsePositive}>False Positive</button>
//                 </div>
//               </div>
//             </div>

//             {/* AI Detection Alerts */}
//             <div className={`alert-card high-alert ${isAlertActive('suspicious-activity-alert')}`} id="suspicious-activity-alert">
//               <div className="alert-card-content">
//                 <div className="alert-header">
//                   <div className="alert-badge-container">
//                     <span className="alert-badge high">HIGH</span>
//                     <h3 className="alert-title">AI Detection: Suspicious Activity</h3>
//                   </div>
//                   <span className="alert-time">5 mins ago</span>
//                 </div>

//                 <div className="alert-body">
//                   <div className="alert-image">
//                     <div className="image-placeholder video">
//                       <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
//                       </svg>
//                     </div>
//                   </div>
//                   <div className="alert-details">
//                     <div className="details-list">
//                       <p className="detail-item"><strong>Location:</strong> Shrine Area, Camera 7</p>
//                       <p className="detail-item"><strong>Detection:</strong> Unattended object detected</p>
//                       <p className="detail-item"><strong>Threat Level:</strong> <span className="threat-high">7/10</span></p>
//                       <p className="detail-item"><strong>Duration:</strong> 5 minutes</p>
//                     </div>
//                   </div>
//                 </div>

//                 {/* AI Suggestions Section */}
//                 <div className="ai-suggestions">
//                   <div className="ai-suggestions-header">
//                     <div className="ai-icon">
//                       <i className="fas fa-robot text-xs"></i>
//                     </div>
//                     <h4 className="ai-suggestions-title">AI Recommendations</h4>
//                   </div>
//                   <ul className="ai-suggestions-list">
//                     <li className="ai-suggestion-item">
//                       <div className="suggestion-bullet"></div>
//                       <p className="suggestion-text">Dispatch security team to investigate the unattended object immediately</p>
//                     </li>
//                     <li className="ai-suggestion-item">
//                       <div className="suggestion-bullet"></div>
//                       <p className="suggestion-text">Review camera footage to identify who left the object</p>
//                     </li>
//                     <li className="ai-suggestion-item">
//                       <div className="suggestion-bullet"></div>
//                       <p className="suggestion-text">Consider temporarily restricting access to the shrine area</p>
//                     </li>
//                     <li className="ai-suggestion-item">
//                       <div className="suggestion-bullet"></div>
//                       <p className="suggestion-text">Prepare emergency protocols in case object poses a threat</p>
//                     </li>
//                   </ul>
//                   <div className="ai-action-buttons">
//                     <button className="ai-action-btn proceed" onClick={handleProceed3}>Proceed</button>
//                     <button className="ai-action-btn manage" onClick={handleCancel3}>Cancel</button>
//                   </div>
//                 </div>

//                 <div className="alert-actions">
//                   <button className="action-btn primary high" onClick={handleDispatchSecurity}>Dispatch Security</button>
//                   <button className="action-btn secondary" onClick={handleViewVideo}>View Video</button>
//                   <button className="action-btn secondary" onClick={handleFalsePositive}>False Positive</button>
//                 </div>
//               </div>
//             </div>

//             {/* Low Priority Alert */}
//             <div className={`alert-card low-alert ${isAlertActive('schedule-update-alert')}`} id="schedule-update-alert">
//               <div className="alert-card-content">
//                 <div className="alert-header">
//                   <div className="alert-badge-container">
//                     <span className="alert-badge low">INFO</span>
//                     <h3 className="alert-title">Schedule Update: Evening Aarti Time Changed</h3>
//                   </div>
//                   <span className="alert-time">1 hour ago</span>
//                 </div>

//                 <div className="alert-body-simple">
//                   <p className="alert-description">
//                     Evening Aarti has been rescheduled from 6:00 PM to 6:30 PM due to special ceremony.
//                   </p>
//                 </div>

//                 {/* AI Suggestions Section */}
//                 <div className="ai-suggestions">
//                   <div className="ai-suggestions-header">
//                     <div className="ai-icon">
//                       <i className="fas fa-robot text-xs"></i>
//                     </div>
//                     <h4 className="ai-suggestions-title">AI Recommendations</h4>
//                   </div>
//                   <ul className="ai-suggestions-list">
//                     <li className="ai-suggestion-item">
//                       <div className="suggestion-bullet"></div>
//                       <p className="suggestion-text">Update digital display boards with new timing information</p>
//                     </li>
//                     <li className="ai-suggestion-item">
//                       <div className="suggestion-bullet"></div>
//                       <p className="suggestion-text">Send notification to all temple staff about the schedule change</p>
//                     </li>
//                     <li className="ai-suggestion-item">
//                       <div className="suggestion-bullet"></div>
//                       <p className="suggestion-text">Make announcement at regular intervals to inform visitors</p>
//                     </li>
//                     <li className="ai-suggestion-item">
//                       <div className="suggestion-bullet"></div>
//                       <p className="suggestion-text">Update temple website and social media with new timing</p>
//                     </li>
//                   </ul>
//                   <div className="ai-action-buttons">
//                     <button className="ai-action-btn proceed" onClick={handleProceed4}>Proceed</button>
//                     <button className="ai-action-btn manage" onClick={handleCancel4}>Cancel</button>
//                   </div>
//                 </div>

//                 <div className="alert-actions">
//                   <button className="action-btn primary low" onClick={handleAcknowledge}>Acknowledge</button>
//                   <button className="action-btn secondary" onClick={handleBroadcastUpdate}>Broadcast Update</button>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Sidebar */}
//           <div className="sidebar">
//             {/* System Status */}
//             <div className="sidebar-card">
//               <h3 className="sidebar-title">System Status</h3>
//               <div className="status-list">
//                 <div className="status-item">
//                   <span className="status-label">Alert System</span>
//                   <span className="status-badge online">
//                     <span className="status-dot"></span>
//                     Online
//                   </span>
//                 </div>
//                 <div className="status-item">
//                   <span className="status-label">AI Detection</span>
//                   <span className="status-badge online">
//                     <span className="status-dot"></span>
//                     Active
//                   </span>
//                 </div>
//                 <div className="status-item">
//                   <span className="status-label">Camera Network</span>
//                   <span className="status-badge online">
//                     <span className="status-dot"></span>
//                     98% Uptime
//                   </span>
//                 </div>
//                 <div className="status-item">
//                   <span className="status-label">SMS Gateway</span>
//                   <span className="status-badge degraded">
//                     <span className="status-dot"></span>
//                     Degraded
//                   </span>
//                 </div>
//               </div>
//             </div>

//             {/* Quick Actions */}
//             <div className="sidebar-card">
//               <h3 className="sidebar-title">Quick Actions</h3>
//               <div className="action-buttons">
//                 <button className="quick-action-btn emergency" onClick={handleEmergencyBroadcast}>
//                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
//                   </svg>
//                   Emergency Broadcast
//                 </button>
//                 <button className="quick-action-btn alert" onClick={handleAlertAllTeams}>
//                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
//                   </svg>
//                   Alert All Teams
//                 </button>
//                 <button className="quick-action-btn analytics" onClick={handleViewAnalytics}>
//                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
//                   </svg>
//                   View Analytics
//                 </button>
//               </div>
//             </div>

//             {/* Recent Activity */}
//             <div className="sidebar-card">
//               <h3 className="sidebar-title">Recent Activity</h3>
//               <div className="activity-list">
//                 <div className="activity-item">
//                   <div className="activity-indicator resolved"></div>
//                   <div>
//                     <p className="activity-text">Alert resolved: Lost child found</p>
//                     <p className="activity-time">15 mins ago</p>
//                   </div>
//                 </div>
//                 <div className="activity-item">
//                   <div className="activity-indicator info"></div>
//                   <div>
//                     <p className="activity-text">Security Team B checked in</p>
//                     <p className="activity-time">22 mins ago</p>
//                   </div>
//                 </div>
//                 <div className="activity-item">
//                   <div className="activity-indicator warning"></div>
//                   <div>
//                     <p className="activity-text">Medical team dispatched to Gate 3</p>
//                     <p className="activity-time">35 mins ago</p>
//                   </div>
//                 </div>
//                 <div className="activity-item">
//                   <div className="activity-indicator resolved"></div>
//                   <div>
//                     <p className="activity-text">System health check completed</p>
//                     <p className="activity-time">1 hour ago</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Active Teams */}
//             <div className="sidebar-card">
//               <h3 className="sidebar-title">Active Teams</h3>
//               <div className="teams-list">
//                 <div className="team-item">
//                   <span className="team-name">Security Team A</span>
//                   <span className="status-badge online">
//                     <span className="status-dot"></span>
//                     Active
//                   </span>
//                 </div>
//                 <div className="team-item">
//                   <span className="team-name">Security Team B</span>
//                   <span className="status-badge online">
//                     <span className="status-dot"></span>
//                     Active
//                   </span>
//                 </div>
//                 <div className="team-item">
//                   <span className="team-name">Medical Team</span>
//                   <span className="status-badge degraded">
//                     <span className="status-dot"></span>
//                     On Call
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </main>

//       {/* Mobile Notification Bar */}
//       <div className="mobile-nav">
//         <div className="nav-items">
//           <button className="nav-item active" onClick={handleCriticalAlert}>
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
//             </svg>
//             <span className="nav-label">Alerts</span>
//           </button>
//           <button className="nav-item" onClick={handleViewAnalytics}>
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
//             </svg>
//             <span className="nav-label">Reports</span>
//           </button>
//           <button className="nav-item" onClick={handleViewVideo}>
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2" />
//             </svg>
//             <span className="nav-label">Cameras</span>
//           </button>
//         </div>
//       </div>

//       <style jsx>{`
//         .alert-dashboard {
//           background-color: #f9fafb;
//           min-height: 100vh;
//         }

//         /* Agent Styles */
//         .agent-container {
//           position: fixed;
//           left: 20px;
//           bottom: 20px;
//           z-index: 100;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//         }

//         .agent-image-wrapper {
//           position: relative;
//           width: 120px;
//           height: 120px;
//           border-radius: 50%;
//           overflow: visible;
//           cursor: pointer;
//           border: 3px solid rgba(239, 68, 68, 0.8);
//           box-shadow: 0 0 20px rgba(239, 68, 68, 0.5);
//           transition: all 0.3s ease;
//         }

//         .agent-image-wrapper:hover {
//           transform: scale(1.05);
//           box-shadow: 0 0 30px rgba(239, 68, 68, 0.7);
//         }

//         .circle-wave {
//           position: relative;
//           width: 100%;
//           height: 100%;
//           border-radius: 50%;
//           overflow: hidden;
//         }

//         .agent-image {
//           width: 100%;
//           height: 100%;
//           object-fit: cover;
//           border-radius: 50%;
//           position: relative;
//           z-index: 2;
//         }

//         .wave {
//           position: absolute;
//           top: 50%;
//           left: 50%;
//           transform: translate(-50%, -50%);
//           border-radius: 50%;
//           animation: wave 3s linear infinite;
//         }

//         .wave-1 {
//           border: 2px solid rgba(59, 130, 246, 0.6);
//         }

//         .wave-2 {
//           border: 2px solid rgba(34, 197, 94, 0.6);
//           width: 130%;
//           height: 130%;
//           animation-delay: 1s;
//         }

//         .wave-3 {
//           border: 2px solid rgba(249, 115, 22, 0.6);
//           width: 160%;
//           height: 160%;
//           animation-delay: 2s;
//         }

//         .energy-ring {
//           position: absolute;
//           top: 50%;
//           left: 50%;
//           transform: translate(-50%, -50%);
//           border-radius: 50%;
//           animation: energy 4s linear infinite;
//         }

//         .ring-1 {
//           border: 1px solid rgba(168, 85, 247, 0.4);
//           width: 140%;
//           height: 140%;
//           animation-delay: 0s;
//         }

//         .ring-2 {
//           border: 1px solid rgba(236, 72, 153, 0.4);
//           width: 170%;
//           height: 170%;
//           animation-delay: 1.3s;
//         }

//         .ring-3 {
//           border: 1px solid rgba(245, 158, 11, 0.4);
//           width: 200%;
//           height: 200%;
//           animation-delay: 2.6s;
//         }

//         .energy-pulse {
//           position: absolute;
//           top: 50%;
//           left: 50%;
//           transform: translate(-50%, -50%);
//           width: 100%;
//           height: 100%;
//           border-radius: 50%;
//           background: radial-gradient(circle, rgba(239, 68, 68, 0.3) 0%, transparent 70%);
//           animation: pulse 2s ease-in-out infinite;
//         }

//         .agent-status {
//           margin-top: 8px;
//           padding: 4px 12px;
//           background: rgba(34, 197, 94, 0.9);
//           color: white;
//           border-radius: 12px;
//           font-size: 12px;
//           font-weight: 600;
//           box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
//         }

//         .agent-message-popup {
//           position: fixed;
//           left: 160px;
//           bottom: 20px;
//           background: white;
//           border-radius: 12px;
//           padding: 16px;
//           box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
//           border-left: 4px solid #3b82f6;
//           max-width: 300px;
//           z-index: 101;
//           animation: slideIn 0.3s ease-out;
//         }

//         .message-header {
//           display: flex;
//           align-items: center;
//           gap: 8px;
//           margin-bottom: 8px;
//           justify-content: space-between;
//         }

//         .agent-avatar-small {
//           width: 32px;
//           height: 32px;
//           border-radius: 50%;
//           object-fit: cover;
//         }

//         .agent-name {
//           font-weight: 600;
//           color: #1f2937;
//           flex: 1;
//         }

//         .close-popup-btn {
//           background: none;
//           border: none;
//           cursor: pointer;
//           color: #6b7280;
//           padding: 4px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//         }

//         .close-popup-btn:hover {
//           color: #374151;
//         }

//         .message-content {
//           color: #4b5563;
//           line-height: 1.5;
//           margin-bottom: 12px;
//         }

//         .message-actions {
//           display: flex;
//           flex-direction: column;
//           gap: 8px;
//         }

//         .message-action-btn {
//           padding: 8px 12px;
//           background: #f3f4f6;
//           border: none;
//           border-radius: 6px;
//           color: #374151;
//           font-size: 12px;
//           cursor: pointer;
//           transition: background-color 0.2s;
//           text-align: left;
//         }

//         .message-action-btn:hover {
//           background: #e5e7eb;
//         }

//         /* Confirmation Message */
//         .confirmation-message {
//           position: fixed;
//           top: 100px;
//           right: 20px;
//           background: #10b981;
//           color: white;
//           padding: 12px 20px;
//           border-radius: 8px;
//           box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
//           z-index: 1000;
//           transform: translateY(-20px);
//           opacity: 0;
//           visibility: hidden;
//           transition: all 0.3s ease;
//         }

//         .confirmation-message.show {
//           transform: translateY(0);
//           opacity: 1;
//           visibility: visible;
//         }

//         .confirmation-content {
//           display: flex;
//           align-items: center;
//           gap: 8px;
//         }

//         .confirmation-icon {
//           width: 20px;
//           height: 20px;
//         }

//         /* Critical Alert Notification */
//         .critical-alert-notification {
//           position: fixed;
//           top: 100px;
//           right: 20px;
//           background: white;
//           border-radius: 12px;
//           box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
//           border-left: 4px solid #ef4444;
//           z-index: 1000;
//           max-width: 400px;
//           animation: slideInRight 0.3s ease-out;
//         }

//         .critical-alert-content {
//           padding: 1.5rem;
//         }

//         .critical-alert-icon {
//           padding: 0.5rem;
//           background: #fef2f2;
//           border-radius: 0.5rem;
//           flex-shrink: 0;
//         }

//         .critical-alert-details {
//           flex: 1;
//           min-width: 0;
//         }

//         .critical-alert-header {
//           display: flex;
//           justify-content: space-between;
//           align-items: flex-start;
//           margin-bottom: 0.5rem;
//         }

//         .critical-alert-title {
//           font-size: 1.125rem;
//           font-weight: 600;
//           color: #dc2626;
//           margin: 0;
//         }

//         .critical-alert-close {
//           padding: 0.25rem;
//           background: none;
//           border: none;
//           cursor: pointer;
//           color: #6b7280;
//           transition: color 0.2s;
//           flex-shrink: 0;
//         }

//         .critical-alert-close:hover {
//           color: #374151;
//         }

//         .critical-alert-message {
//           color: #6b7280;
//           margin-bottom: 1rem;
//           line-height: 1.5;
//         }

//         .critical-alert-actions {
//           display: flex;
//           gap: 0.75rem;
//         }

//         .critical-alert-btn-primary {
//           padding: 0.5rem 1rem;
//           background: #dc2626;
//           color: white;
//           border: none;
//           border-radius: 0.375rem;
//           font-weight: 500;
//           cursor: pointer;
//           transition: background-color 0.2s;
//         }

//         .critical-alert-btn-primary:hover {
//           background: #b91c1c;
//         }

//         .critical-alert-btn-secondary {
//           padding: 0.5rem 1rem;
//           background: #f3f4f6;
//           color: #374151;
//           border: none;
//           border-radius: 0.375rem;
//           font-weight: 500;
//           cursor: pointer;
//           transition: background-color 0.2s;
//         }

//         .critical-alert-btn-secondary:hover {
//           background: #e5e7eb;
//         }

//         @keyframes slideInRight {
//           from {
//             transform: translateX(100%);
//             opacity: 0;
//           }
//           to {
//             transform: translateX(0);
//             opacity: 1;
//           }
//         }

//         @keyframes slideIn {
//           from {
//             transform: translateX(-20px);
//             opacity: 0;
//           }
//           to {
//             transform: translateX(0);
//             opacity: 1;
//           }
//         }

//         /* Missing Person Details Popup */
//         .details-popup {
//           position: fixed;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 100%;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           z-index: 1000;
//           opacity: 0;
//           visibility: hidden;
//           transition: all 0.3s ease;
//         }

//         .details-popup.show {
//           opacity: 1;
//           visibility: visible;
//         }

//         .details-popup-content {
//           background: white;
//           border-radius: 12px;
//           padding: 24px;
//           max-width: 600px;
//           max-height: 80vh;
//           overflow-y: auto;
//           box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
//           z-index: 1002;
//           position: relative;
//           transform: scale(0.9);
//           transition: transform 0.3s ease;
//         }

//         .details-popup.show .details-popup-content {
//           transform: scale(1);
//         }

//         .details-popup-header {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           margin-bottom: 20px;
//           padding-bottom: 16px;
//           border-bottom: 1px solid #e5e7eb;
//         }

//         .details-popup-header h3 {
//           margin: 0;
//           color: #1f2937;
//           font-size: 1.5rem;
//         }

//         .close-btn {
//           background: none;
//           border: none;
//           cursor: pointer;
//           color: #6b7280;
//           padding: 4px;
//         }

//         .close-btn:hover {
//           color: #374151;
//         }

//         .details-popup-body {
//           display: flex;
//           flex-direction: column;
//           gap: 20px;
//         }

//         .detail-section h4 {
//           margin: 0 0 12px 0;
//           color: #374151;
//           font-size: 1.125rem;
//         }

//         .detail-grid {
//           display: grid;
//           grid-template-columns: 1fr;
//           gap: 8px;
//         }

//         .detail-item {
//           padding: 8px 0;
//           border-bottom: 1px solid #f3f4f6;
//         }

//         .detail-item:last-child {
//           border-bottom: none;
//         }

//         .details-popup-overlay {
//           position: absolute;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 100%;
//           background: rgba(0, 0, 0, 0.5);
//           z-index: 1001;
//         }

//         .ripple {
//           position: absolute;
//           border-radius: 50%;
//           background: rgba(239, 68, 68, 0.6);
//           transform: scale(0);
//           animation: ripple 0.6s linear;
//         }

//         /* Header Styles */
//         .header {
//           background: white;
//           border-bottom: 1px solid #e5e7eb;
//           box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
//           position: sticky;
//           top: 0;
//           z-index: 40;
//         }

//         .header-container {
//           max-width: 100%;
//           margin: 0 auto;
//           padding: 1rem 1.5rem;
//         }

//         .logo-icon {
//           padding: 0;
//           overflow: hidden;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           width: 60px;
//           height: 60px;
//         }

//         .logo-icon img {
//           width: 100%;
//           height: 100%;
//           object-fit: contain;
//           display: block;
//         }

//         .header-title {
//           font-size: 1.5rem;
//           font-weight: 700;
//           color: #1f2937;
//           margin: 0;
//         }

//         .header-subtitle {
//           font-size: 0.875rem;
//           color: #6b7280;
//           margin: 0;
//         }

//         .header-actions {
//           display: flex;
//           align-items: center;
//           gap: 1rem;
//         }

//         .notification-btn {
//           position: relative;
//           padding: 0.5rem;
//           border-radius: 0.5rem;
//           background: #f3f4f6;
//           border: none;
//           cursor: pointer;
//           transition: background-color 0.2s;
//         }

//         .notification-btn:hover {
//           background: #e5e7eb;
//         }

//         .notification-dot {
//           position: absolute;
//           top: 0.5rem;
//           right: 0.5rem;
//           width: 0.5rem;
//           height: 0.5rem;
//           background: #ef4444;
//           border-radius: 50%;
//         }

//         .user-profile {
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//         }

//         .user-avatar {
//           width: 2.5rem;
//           height: 2.5rem;
//           border-radius: 50%;
//           background: #3b82f6;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           color: white;
//           font-weight: 600;
//         }

//         .user-name {
//           font-weight: 500;
//           color: #374151;
//         }

//         /* Mobile Menu */
//         .mobile-menu-button {
//           display: none;
//           padding: 0.5rem;
//           border-radius: 0.375rem;
//           background: #f3f4f6;
//           border: none;
//           cursor: pointer;
//         }

//         .mobile-menu {
//           position: fixed;
//           top: 0;
//           left: -100%;
//           width: 300px;
//           height: 100vh;
//           background: white;
//           box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
//           transition: left 0.3s ease;
//           z-index: 50;
//         }

//         .mobile-menu.active {
//           left: 0;
//         }

//         .mobile-menu-header {
//           padding: 1.5rem;
//           background: #3b82f6;
//           color: white;
//         }

//         .mobile-menu-title {
//           font-size: 1.25rem;
//           font-weight: 600;
//           margin: 0;
//         }

//         .mobile-menu-subtitle {
//           font-size: 0.875rem;
//           opacity: 0.9;
//           margin: 0;
//         }

//         .mobile-menu-content {
//           padding: 1.5rem;
//         }

//         .mobile-menu-section-title {
//           font-size: 0.875rem;
//           font-weight: 600;
//           color: #6b7280;
//           margin-bottom: 1rem;
//           text-transform: uppercase;
//         }

//         .mobile-menu-list {
//           list-style: none;
//           padding: 0;
//           margin: 0 0 2rem 0;
//         }

//         .mobile-menu-link {
//           display: block;
//           padding: 0.75rem 0;
//           color: #374151;
//           text-decoration: none;
//           border-bottom: 1px solid #f3f4f6;
//           transition: color 0.2s;
//         }

//         .mobile-menu-link.active {
//           color: #3b82f6;
//           font-weight: 600;
//         }

//         .mobile-menu-link:hover {
//           color: #3b82f6;
//         }

//         .mobile-menu-actions {
//           display: flex;
//           flex-direction: column;
//           gap: 0.75rem;
//         }

//         .mobile-action-btn {
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//           padding: 0.75rem 1rem;
//           border: none;
//           border-radius: 0.5rem;
//           font-weight: 500;
//           cursor: pointer;
//           transition: all 0.2s;
//         }

//         .mobile-action-btn.emergency {
//           background: #fef2f2;
//           color: #dc2626;
//         }

//         .mobile-action-btn.alert {
//           background: #fffbeb;
//           color: #d97706;
//         }

//         .overlay {
//           position: fixed;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 100%;
//           background: rgba(0, 0, 0, 0.5);
//           opacity: 0;
//           visibility: hidden;
//           transition: all 0.3s ease;
//           z-index: 45;
//         }

//         .overlay.active {
//           opacity: 1;
//           visibility: visible;
//         }

//         /* Main Content */
//         .main-content {
//           padding: 1.5rem;
//         }

//         /* Mobile Stats */
//         .mobile-stats {
//           display: none;
//           margin-bottom: 1.5rem;
//         }

//         .stats-card {
//           background: white;
//           border-radius: 0.75rem;
//           padding: 1.5rem;
//           box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
//         }

//         .stats-title {
//           font-size: 1.125rem;
//           font-weight: 600;
//           color: #1f2937;
//           margin: 0;
//         }

//         .stats-update {
//           font-size: 0.875rem;
//           color: #6b7280;
//         }

//         .stats-grid-mobile {
//           display: grid;
//           grid-template-columns: repeat(4, 1fr);
//           gap: 1rem;
//         }

//         .stat-item {
//           text-align: center;
//           padding: 1rem;
//           border-radius: 0.5rem;
//         }

//         .stat-item.critical {
//           background: #fef2f2;
//         }

//         .stat-item.high {
//           background: #fffbeb;
//         }

//         .stat-item.medium {
//           background: #f0f9ff;
//         }

//         .stat-item.response {
//           background: #f0fdf4;
//         }

//         .stat-label {
//           font-size: 0.875rem;
//           color: #6b7280;
//           margin: 0 0 0.5rem 0;
//         }

//         .stat-value {
//           font-size: 1.5rem;
//           font-weight: 700;
//           margin: 0;
//         }

//         .stat-item.critical .stat-value {
//           color: #dc2626;
//         }

//         .stat-item.high .stat-value {
//           color: #d97706;
//         }

//         .stat-item.medium .stat-value {
//           color: #0ea5e9;
//         }

//         .stat-item.response .stat-value {
//           color: #059669;
//         }

//         /* Stats Overview */
//         .stats-overview {
//           display: grid;
//           grid-template-columns: repeat(4, 1fr);
//           gap: 1.5rem;
//           margin-bottom: 2rem;
//         }

//         .stat-card {
//           background: white;
//           border-radius: 0.75rem;
//           padding: 1.5rem;
//           box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
//           border: 1px solid #e5e7eb;
//         }

//         .stat-card-content {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//         }

//         .stat-card-label {
//           font-size: 0.875rem;
//           color: #6b7280;
//           margin: 0 0 0.5rem 0;
//         }

//         .stat-card-value {
//           font-size: 2rem;
//           font-weight: 700;
//           margin: 0;
//         }

//         .stat-icon {
//           padding: 0.75rem;
//           border-radius: 0.5rem;
//         }

//         .stat-icon.critical {
//           background: #fef2f2;
//         }

//         .stat-icon.high {
//           background: #fffbeb;
//         }

//         .stat-icon.medium {
//           background: #f0f9ff;
//         }

//         .stat-icon.response {
//           background: #f0fdf4;
//         }

//         /* Content Grid */
//         .content-grid {
//           display: grid;
//           grid-template-columns: 1fr 350px;
//           gap: 2rem;
//         }

//         /* Alert Center */
//         .alert-center {
//           display: flex;
//           flex-direction: column;
//           gap: 1.5rem;
//         }

//         .alert-card {
//           background: white;
//           border-radius: 0.75rem;
//           box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
//           border: 1px solid #e5e7eb;
//           transition: all 0.3s ease;
//         }

//         .alert-card.active {
//           border-color: #3b82f6;
//           box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);
//         }

//         .alert-card.inactive {
//           opacity: 0.7;
//         }

//         .alert-card.critical-alert {
//           border-left: 4px solid #dc2626;
//         }

//         .alert-card.high-alert {
//           border-left: 4px solid #d97706;
//         }

//         .alert-card.low-alert {
//           border-left: 4px solid #0ea5e9;
//         }

//         .alert-card-content {
//           padding: 1.5rem;
//         }

//         .alert-header {
//           display: flex;
//           justify-content: space-between;
//           align-items: flex-start;
//           margin-bottom: 1rem;
//         }

//         .alert-badge-container {
//           display: flex;
//           align-items: center;
//           gap: 0.75rem;
//         }

//         .alert-badge {
//           padding: 0.25rem 0.75rem;
//           border-radius: 9999px;
//           font-size: 0.75rem;
//           font-weight: 600;
//           text-transform: uppercase;
//         }

//         .alert-badge.critical {
//           background: #fef2f2;
//           color: #dc2626;
//         }

//         .alert-badge.high {
//           background: #fffbeb;
//           color: #d97706;
//         }

//         .alert-badge.low {
//           background: #f0f9ff;
//           color: #0ea5e9;
//         }

//         .alert-title {
//           font-size: 1.25rem;
//           font-weight: 600;
//           color: #1f2937;
//           margin: 0;
//         }

//         .alert-time {
//           font-size: 0.875rem;
//           color: #6b7280;
//         }

//         .alert-body {
//           display: grid;
//           grid-template-columns: 1fr 2fr;
//           gap: 1.5rem;
//           margin-bottom: 1.5rem;
//         }

//         .alert-image {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//         }

//         .alert-image img {
//           width: 100%;
//           height: 10rem;
//           object-fit: cover;
//           border-radius: 0.5rem;
//         }

//         .image-placeholder {
//           width: 100%;
//           height: 10rem;
//           background: #f9fafb;
//           border: 2px dashed #d1d5db;
//           border-radius: 0.5rem;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//         }

//         .alert-details {
//           display: flex;
//           flex-direction: column;
//           justify-content: space-between;
//         }

//         .details-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 0.75rem;
//         }

//         .details-list {
//           display: flex;
//           flex-direction: column;
//           gap: 0.5rem;
//         }

//         .detail-item {
//           margin: 0;
//           color: #374151;
//         }

//         .detail-item strong {
//           color: #1f2937;
//         }

//         .threat-high {
//           color: #dc2626;
//           font-weight: 600;
//         }

//         .alert-status {
//           display: flex;
//           align-items: center;
//           gap: 1rem;
//           margin-top: 1rem;
//         }

//         .status-badge {
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//           padding: 0.25rem 0.75rem;
//           background: #f0f9ff;
//           color: #0c4a6e;
//           border-radius: 9999px;
//           font-size: 0.875rem;
//           font-weight: 500;
//         }

//         .status-badge.searching {
//           background: #fffbeb;
//           color: #92400e;
//         }

//         .status-dot {
//           width: 0.5rem;
//           height: 0.5rem;
//           border-radius: 50%;
//           background: currentColor;
//         }

//         .assigned-team {
//           font-size: 0.875rem;
//           color: #6b7280;
//         }

//         .alert-body-simple {
//           margin-bottom: 1.5rem;
//         }

//         .alert-description {
//           color: #374151;
//           line-height: 1.6;
//           margin: 0;
//         }

//         /* AI Suggestions */
//         .ai-suggestions {
//           background: #f8fafc;
//           border-radius: 0.5rem;
//           padding: 1.5rem;
//           margin-bottom: 1.5rem;
//         }

//         .ai-suggestions-header {
//           display: flex;
//           align-items: center;
//           gap: 0.75rem;
//           margin-bottom: 1rem;
//         }

//         .ai-icon {
//           width: 2rem;
//           height: 2rem;
//           background: #3b82f6;
//           border-radius: 50%;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           color: white;
//         }

//         .ai-suggestions-title {
//           font-size: 1.125rem;
//           font-weight: 600;
//           color: #1f2937;
//           margin: 0;
//         }

//         .ai-suggestions-list {
//           list-style: none;
//           padding: 0;
//           margin: 0 0 1.5rem 0;
//         }

//         .ai-suggestion-item {
//           display: flex;
//           align-items: flex-start;
//           gap: 0.75rem;
//           padding: 0.75rem 0;
//           border-bottom: 1px solid #e2e8f0;
//         }

//         .ai-suggestion-item:last-child {
//           border-bottom: none;
//         }

//         .suggestion-bullet {
//           width: 0.5rem;
//           height: 0.5rem;
//           background: #3b82f6;
//           border-radius: 50%;
//           margin-top: 0.375rem;
//           flex-shrink: 0;
//         }

//         .suggestion-text {
//           color: #374151;
//           line-height: 1.5;
//           margin: 0;
//         }

//         .ai-action-buttons {
//           display: flex;
//           gap: 0.75rem;
//         }

//         .ai-action-btn {
//           padding: 0.5rem 1rem;
//           border: none;
//           border-radius: 0.375rem;
//           font-weight: 500;
//           cursor: pointer;
//           transition: all 0.2s;
//         }

//         .ai-action-btn.proceed {
//           background: #3b82f6;
//           color: white;
//         }

//         .ai-action-btn.manage {
//           background: #f3f4f6;
//           color: #374151;
//         }

//         /* Alert Actions */
//         .alert-actions {
//           display: flex;
//           gap: 0.75rem;
//           flex-wrap: wrap;
//         }

//         .action-btn {
//           padding: 0.5rem 1rem;
//           border: none;
//           border-radius: 0.375rem;
//           font-weight: 500;
//           cursor: pointer;
//           transition: all 0.2s;
//         }

//         .action-btn.primary {
//           color: white;
//         }

//         .action-btn.primary.critical {
//           background: #dc2626;
//         }

//         .action-btn.primary.high {
//           background: #d97706;
//         }

//         .action-btn.primary.low {
//           background: #0ea5e9;
//         }

//         .action-btn.primary.success {
//           background: #059669;
//         }

//         .action-btn.secondary {
//           background: #f3f4f6;
//           color: #374151;
//         }

//         /* Sidebar */
//         .sidebar {
//           display: flex;
//           flex-direction: column;
//           gap: 1.5rem;
//         }

//         .sidebar-card {
//           background: white;
//           border-radius: 0.75rem;
//           padding: 1.5rem;
//           box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
//           border: 1px solid #e5e7eb;
//         }

//         .sidebar-title {
//           font-size: 1.125rem;
//           font-weight: 600;
//           color: #1f2937;
//           margin: 0 0 1rem 0;
//         }

//         .status-list {
//           display: flex;
//           flex-direction: column;
//           gap: 1rem;
//         }

//         .status-item {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//         }

//         .status-label {
//           color: #374151;
//           font-size: 0.875rem;
//         }

//         .status-badge {
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//           padding: 0.25rem 0.75rem;
//           border-radius: 9999px;
//           font-size: 0.75rem;
//           font-weight: 500;
//         }

//         .status-badge.online {
//           background: #f0fdf4;
//           color: #166534;
//         }

//         .status-badge.degraded {
//           background: #fffbeb;
//           color: #92400e;
//         }

//         .action-buttons {
//           display: flex;
//           flex-direction: column;
//           gap: 0.75rem;
//         }

//         .quick-action-btn {
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//           padding: 0.75rem 1rem;
//           border: none;
//           border-radius: 0.5rem;
//           font-weight: 500;
//           cursor: pointer;
//           transition: all 0.2s;
//         }

//         .quick-action-btn.emergency {
//           background: #fef2f2;
//           color: #dc2626;
//         }

//         .quick-action-btn.alert {
//           background: #fffbeb;
//           color: #d97706;
//         }

//         .quick-action-btn.analytics {
//           background: #f0f9ff;
//           color: #0c4a6e;
//         }

//         .activity-list {
//           display: flex;
//           flex-direction: column;
//           gap: 1rem;
//         }

//         .activity-item {
//           display: flex;
//           align-items: flex-start;
//           gap: 0.75rem;
//         }

//         .activity-indicator {
//           width: 0.5rem;
//           height: 0.5rem;
//           border-radius: 50%;
//           margin-top: 0.375rem;
//           flex-shrink: 0;
//         }

//         .activity-indicator.resolved {
//           background: #059669;
//         }

//         .activity-indicator.info {
//           background: #3b82f6;
//         }

//         .activity-indicator.warning {
//           background: #d97706;
//         }

//         .activity-text {
//           font-size: 0.875rem;
//           color: #374151;
//           margin: 0 0 0.25rem 0;
//         }

//         .activity-time {
//           font-size: 0.75rem;
//           color: #6b7280;
//           margin: 0;
//         }

//         .teams-list {
//           display: flex;
//           flex-direction: column;
//           gap: 1rem;
//         }

//         .team-item {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//         }

//         .team-name {
//           font-size: 0.875rem;
//           color: #374151;
//         }

//         /* Mobile Navigation */
//         .mobile-nav {
//           display: none;
//           position: fixed;
//           bottom: 0;
//           left: 0;
//           right: 0;
//           background: white;
//           border-top: 1px solid #e5e7eb;
//           z-index: 40;
//         }

//         .nav-items {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//         }

//         .nav-item {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           gap: 0.25rem;
//           padding: 0.75rem;
//           background: none;
//           border: none;
//           cursor: pointer;
//           transition: background-color 0.2s;
//         }

//         .nav-item.active {
//           color: #3b82f6;
//         }

//         .nav-label {
//           font-size: 0.75rem;
//         }

//         /* Animations */
//         @keyframes ripple {
//           to {
//             transform: scale(4);
//             opacity: 0;
//           }
//         }

//         @keyframes wave {
//           0% {
//             width: 100%;
//             height: 100%;
//             opacity: 1;
//           }
//           100% {
//             width: 200%;
//             height: 200%;
//             opacity: 0;
//           }
//         }

//         @keyframes energy {
//           0%, 100% {
//             opacity: 1;
//             transform: translate(-50%, -50%) scale(1);
//           }
//           50% {
//             opacity: 0.5;
//             transform: translate(-50%, -50%) scale(1.1);
//           }
//         }

//         @keyframes pulse {
//           0%, 100% {
//             opacity: 0.5;
//             transform: translate(-50%, -50%) scale(1);
//           }
//           50% {
//             opacity: 0.8;
//             transform: translate(-50%, -50%) scale(1.05);
//           }
//         }

//         @keyframes pulse-border {
//           0%, 100% { border-color: rgba(239, 68, 68, 1); }
//           50% { border-color: rgba(239, 68, 68, 0.5); }
//         }

//         /* Responsive Design */
//         @media (max-width: 1024px) {
//           .content-grid {
//             grid-template-columns: 1fr;
//           }
          
//           .sidebar {
//             display: none;
//           }
          
//           .stats-overview {
//             grid-template-columns: repeat(2, 1fr);
//           }
//         }

//         @media (max-width: 768px) {
//           .header-container {
//             padding: 1rem;
//           }
          
//           .header-title {
//             font-size: 1.25rem;
//           }
          
//           .mobile-menu-button {
//             display: block;
//           }
          
//           .user-name {
//             display: none;
//           }
          
//           .stats-overview {
//             grid-template-columns: 1fr;
//           }
          
//           .mobile-stats {
//             display: block;
//           }
          
//           .alert-body {
//             grid-template-columns: 1fr;
//           }
          
//           .alert-actions {
//             flex-direction: column;
//           }
          
//           .mobile-nav {
//             display: block;
//           }

//           .critical-alert-notification {
//             top: 80px;
//             right: 10px;
//             left: 10px;
//             max-width: none;
//           }

//           .agent-message-popup {
//             left: 20px;
//             right: 20px;
//             max-width: none;
//             bottom: 100px;
//           }

//           .agent-container {
//             left: 10px;
//             bottom: 10px;
//           }

//           .agent-image-wrapper {
//             width: 80px;
//             height: 80px;
//           }
//         }

//         @media (max-width: 640px) {
//           .main-content {
//             padding: 1rem;
//           }
          
//           .stats-grid-mobile {
//             grid-template-columns: repeat(2, 1fr);
//           }
          
//           .ai-action-buttons {
//             flex-direction: column;
//           }

//           .critical-alert-actions {
//             flex-direction: column;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default AlertDashboard;




import React, { useState, useRef, useEffect } from 'react';

const AlertDashboard: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [agentMessageVisible, setAgentMessageVisible] = useState(false);
  const [agentMessage, setAgentMessage] = useState('');
  const [activeAlert, setActiveAlert] = useState('missing-person-alert');
  const [showMissingPersonDetails, setShowMissingPersonDetails] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState({ visible: false, message: '' });
  const [showCriticalAlert, setShowCriticalAlert] = useState(true);
  const [showAgentPopup, setShowAgentPopup] = useState(false);

  const agentImageWrapperRef = useRef<HTMLDivElement>(null);
  const agentMessageRef = useRef<HTMLDivElement>(null);

  // Mobile Menu Toggle
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  // Function to create ripple effect
  const createRipple = (event: React.MouseEvent) => {
    if (!agentImageWrapperRef.current) return;

    const ripple = document.createElement('span');
    const rect = agentImageWrapperRef.current.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    agentImageWrapperRef.current.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  };

  // Function to show agent message
  const showAgentMessage = (message: string) => {
    setAgentMessage(message);
    setAgentMessageVisible(true);

    // Auto-hide the message after 5 seconds
    setTimeout(() => {
      setAgentMessageVisible(false);
    }, 5000);
  };

  // Function to show confirmation message
  const showConfirmationMessage = (message: string) => {
    setShowConfirmation({ visible: true, message });
    setTimeout(() => {
      setShowConfirmation({ visible: false, message: '' });
    }, 3000);
  };

  // Function to advance to next alert
  const advanceToNextAlert = (nextAlert: string) => {
    setActiveAlert(nextAlert);

    // Scroll to the new active alert
    setTimeout(() => {
      const nextAlertElement = document.getElementById(nextAlert);
      if (nextAlertElement) {
        nextAlertElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 500);
  };

  // Function to scroll to specific alert
  const scrollToAlert = (alertId: string) => {
    setActiveAlert(alertId);
    const alertElement = document.getElementById(alertId);
    if (alertElement) {
      alertElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  // Toggle missing person details popup
  const toggleMissingPersonDetails = () => {
    setShowMissingPersonDetails(!showMissingPersonDetails);
  };

  // Function to close critical alert notification
  const handleCloseCriticalAlert = () => {
    setShowCriticalAlert(false);
    showConfirmationMessage("Critical alert dismissed");
  };

  // Function to handle critical alert view details
  const handleCriticalAlert = () => {
    scrollToAlert('missing-person-alert');
    showAgentMessage("Navigating to critical missing person alert. Please review the details.");
    setShowCriticalAlert(false);
  };

  // Toggle agent popup
  const toggleAgentPopup = () => {
    setShowAgentPopup(!showAgentPopup);
    if (!showAgentPopup) {
      showAgentMessage("Hello! I'm SHREE BOT, your security assistant. How can I help you today?");
    }
  };

  // Event handlers for proceed buttons
  const handleProceed1 = () => {
    createRipple({ clientX: 60, clientY: 60 } as React.MouseEvent);
    showAgentMessage("We will take care of the missing person. Our team is already searching the area and we'll find them soon.");
    showConfirmationMessage("Missing person case has been escalated to security team");

    setTimeout(() => {
      advanceToNextAlert('crowd-activity-alert');
    }, 2000);
  };

  const handleProceed2 = () => {
    createRipple({ clientX: 60, clientY: 60 } as React.MouseEvent);
    showAgentMessage("High crowd area detected by camera 5. Dispatching additional security personnel.");
    showConfirmationMessage("Security team dispatched to manage crowd");

    setTimeout(() => {
      advanceToNextAlert('suspicious-activity-alert');
    }, 2000);
  };

  const handleProceed3 = () => {
    createRipple({ clientX: 60, clientY: 60 } as React.MouseEvent);
    showAgentMessage("Suspicious activity confirmed. Security team dispatched to investigate unattended object.");
    showConfirmationMessage("Security team investigating suspicious object");

    setTimeout(() => {
      advanceToNextAlert('schedule-update-alert');
    }, 2000);
  };

  const handleProceed4 = () => {
    createRipple({ clientX: 60, clientY: 60 } as React.MouseEvent);
    showAgentMessage("Schedule update acknowledged. All display boards and announcements have been updated.");
    showConfirmationMessage("Schedule updates applied successfully");
  };

  // Button handlers for alert actions - UPDATED TO NAVIGATE
  const handleAlertAllSecurity = () => {
    showConfirmationMessage("All security teams have been alerted");
    showAgentMessage("All security teams notified. Coordinating search efforts across all temple areas.");
    
    setTimeout(() => {
      advanceToNextAlert('crowd-activity-alert');
    }, 2000);
  };

  const handleBroadcastAnnouncement = () => {
    showConfirmationMessage("Public announcement broadcasted");
    showAgentMessage("Announcement made across all temple speakers. Visitors are being informed about the situation.");
    
    setTimeout(() => {
      advanceToNextAlert('crowd-activity-alert');
    }, 2000);
  };

  const handleMarkResolved = () => {
    showConfirmationMessage("Alert marked as resolved");
    showAgentMessage("Great work! The alert has been resolved successfully.");
    
    setTimeout(() => {
      advanceToNextAlert('crowd-activity-alert');
    }, 2000);
  };

  const handleDispatchSecurity = () => {
    showConfirmationMessage("Security team dispatched");
    showAgentMessage("Security team is en route to the location. ETA: 2 minutes.");
    
    setTimeout(() => {
      advanceToNextAlert('suspicious-activity-alert');
    }, 2000);
  };

  const handleViewVideo = () => {
    showConfirmationMessage("Opening camera footage...");
    showAgentMessage("Accessing live camera feed. Analyzing footage for additional details.");
    
    setTimeout(() => {
      advanceToNextAlert('suspicious-activity-alert');
    }, 2000);
  };

  const handleFalsePositive = () => {
    showConfirmationMessage("Reported as false positive");
    showAgentMessage("Alert marked as false positive. System learning from this feedback.");
    
    setTimeout(() => {
      advanceToNextAlert('suspicious-activity-alert');
    }, 2000);
  };

  const handleAcknowledge = () => {
    showConfirmationMessage("Update acknowledged");
    showAgentMessage("Schedule update acknowledged. Team members have been notified.");
    
    setTimeout(() => {
      // Since this is the last alert, show completion message
      showAgentMessage("All alerts have been processed successfully. Great work!");
    }, 2000);
  };

  const handleBroadcastUpdate = () => {
    showConfirmationMessage("Schedule update broadcasted");
    showAgentMessage("Schedule changes broadcasted to all display boards and visitor apps.");
    
    setTimeout(() => {
      // Since this is the last alert, show completion message
      showAgentMessage("All alerts have been processed successfully. Great work!");
    }, 2000);
  };

  // Handle emergency broadcast
  const handleEmergencyBroadcast = () => {
    showConfirmationMessage("Emergency broadcast initiated");
    showAgentMessage("Emergency broadcast sent to all security teams and temple staff.");
  };

  // Handle alert all teams
  const handleAlertAllTeams = () => {
    showConfirmationMessage("All teams alerted");
    showAgentMessage("All security and response teams have been notified of the situation.");
  };

  // Handle view analytics
  const handleViewAnalytics = () => {
    showConfirmationMessage("Opening analytics dashboard");
    showAgentMessage("Accessing system analytics and performance metrics.");
  };

  // Handle cancel button for each alert
  const handleCancel1 = () => {
    showConfirmationMessage("Action cancelled");
    showAgentMessage("Cancelled current action. Moving to next alert.");
    
    setTimeout(() => {
      advanceToNextAlert('crowd-activity-alert');
    }, 2000);
  };

  const handleCancel2 = () => {
    showConfirmationMessage("Action cancelled");
    showAgentMessage("Cancelled current action. Moving to next alert.");
    
    setTimeout(() => {
      advanceToNextAlert('suspicious-activity-alert');
    }, 2000);
  };

  const handleCancel3 = () => {
    showConfirmationMessage("Action cancelled");
    showAgentMessage("Cancelled current action. Moving to next alert.");
    
    setTimeout(() => {
      advanceToNextAlert('schedule-update-alert');
    }, 2000);
  };

  const handleCancel4 = () => {
    showConfirmationMessage("Action cancelled");
    showAgentMessage("Cancelled current action. All alerts processed.");
    
    setTimeout(() => {
      showAgentMessage("All alerts have been processed. Dashboard is up to date.");
    }, 2000);
  };

  // Check if alert is active
  const isAlertActive = (alertId: string) => {
    return activeAlert === alertId ? 'active' : 'inactive';
  };

  return (
    <div className="alert-dashboard">
      {/* Enhanced Agent Section */}
      <div className="agent-container">
        <div
          className="agent-image-wrapper"
          id="agent-image-wrapper"
          ref={agentImageWrapperRef}
          onClick={(e) => {
            createRipple(e);
            toggleAgentPopup();
          }}
        >
          <div className="circle-wave">
            <img
              src="/src/components/assets/agent.jpg"
              alt="Security Agent"
              className="agent-image"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.onerror = null;
                target.src = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80';
              }}
            />
            <div className="wave wave-1"></div>
            <div className="wave wave-2"></div>
            <div className="wave wave-3"></div>
          </div>
          <div className="energy-ring ring-1"></div>
          <div className="energy-ring ring-2"></div>
          <div className="energy-ring ring-3"></div>
          <div className="energy-pulse"></div>
        </div>
        <div className="agent-status">Online</div>
      </div>

      {/* Agent Message Popup - Now only shows when agent is clicked */}
      {showAgentPopup && (
        <div
          className="agent-message-popup show"
          id="agent-message"
          ref={agentMessageRef}
        >
          <div className="message-header">
            <img
              src="/src/components/assets/agent.jpg"
              alt="Security Agent"
              className="agent-avatar-small"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.onerror = null;
                target.src = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80';
              }}
            />
            <span className="agent-name">SHREE BOT</span>
            <button 
              className="close-popup-btn"
              onClick={() => setShowAgentPopup(false)}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
          <div className="message-content" id="agent-message-content">
            {agentMessage || "Hello! I'm SHREE BOT, your security assistant. How can I help you today?"}
          </div>
          <div className="message-actions">
            <button className="message-action-btn" onClick={() => showAgentMessage("I can help you manage alerts, coordinate security teams, and provide real-time updates. What would you like to do?")}>
              What can you do?
            </button>
            <button className="message-action-btn" onClick={() => showAgentMessage("I'm monitoring all security systems, AI detections, and team activities in real-time. Everything is running smoothly.")}>
              System Status
            </button>
            <button className="message-action-btn" onClick={() => showAgentMessage("You can click any action button in the alerts to proceed. I'll guide you through each step and provide recommendations.")}>
              How to use
            </button>
          </div>
        </div>
      )}

      {/* Confirmation Message */}
      <div className={`confirmation-message ${showConfirmation.visible ? 'show' : ''}`}>
        <div className="confirmation-content">
          <svg className="confirmation-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
          </svg>
          <span>{showConfirmation.message}</span>
        </div>
      </div>

      {/* Critical Alert Notification */}
      {showCriticalAlert && (
        <div className="critical-alert-notification" id="critical-alert-notification">
          <div className="critical-alert-content">
            <div className="flex items-start gap-3">
              <div className="critical-alert-icon">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                </svg>
              </div>
              <div className="critical-alert-details">
                <div className="critical-alert-header">
                  <h3 className="critical-alert-title">Critical Alert</h3>
                  <button className="critical-alert-close" onClick={handleCloseCriticalAlert}>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                  </button>
                </div>
                <p className="critical-alert-message">Missing Person: Dhamodharan in Main Block - Immediate action required</p>
                <div className="critical-alert-actions">
                  <button className="critical-alert-btn-primary" onClick={handleCriticalAlert}>View Details</button>
                  <button className="critical-alert-btn-secondary" onClick={handleCloseCriticalAlert}>Dismiss</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Missing Person Details Popup */}
      <div className={`details-popup ${showMissingPersonDetails ? 'show' : ''}`}>
        <div className="details-popup-content">
          <div className="details-popup-header">
            <h3>Missing Person Details</h3>
            <button className="close-btn" onClick={toggleMissingPersonDetails}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
          <div className="details-popup-body">
            <div className="detail-section">
              <h4>Personal Information</h4>
              <div className="detail-grid">
                <div className="detail-item">
                  <strong>Full Name:</strong> Dhamodharan Kumar
                </div>
                <div className="detail-item">
                  <strong>Age:</strong> 21 years
                </div>
                <div className="detail-item">
                  <strong>Height:</strong> 5.8 feet
                </div>
                <div className="detail-item">
                  <strong>Weight:</strong> 68 kg
                </div>
              </div>
            </div>
            <div className="detail-section">
              <h4>Last Seen</h4>
              <div className="detail-grid">
                <div className="detail-item">
                  <strong>Location:</strong> Main Temple Block, Near Sanctum
                </div>
                <div className="detail-item">
                  <strong>Time:</strong> 3:00 PM (2 hours ago)
                </div>
                <div className="detail-item">
                  <strong>With:</strong> Was with friends group
                </div>
              </div>
            </div>
            <div className="detail-section">
              <h4>Clothing Description</h4>
              <div className="detail-grid">
                <div className="detail-item">
                  <strong>Shirt:</strong> Blue denim shirt
                </div>
                <div className="detail-item">
                  <strong>Pants:</strong> Black jeans
                </div>
                <div className="detail-item">
                  <strong>Footwear:</strong> White sneakers
                </div>
                <div className="detail-item">
                  <strong>Accessories:</strong> Black spectacles, Silver watch on left wrist
                </div>
              </div>
            </div>
            <div className="detail-section">
              <h4>Additional Information</h4>
              <div className="detail-grid">
                <div className="detail-item">
                  <strong>Medical Conditions:</strong> None
                </div>
                <div className="detail-item">
                  <strong>Contact Person:</strong> Father - Raj Kumar (9876543210)
                </div>
                <div className="detail-item">
                  <strong>Special Notes:</strong> Speaks Tamil and English, Carrying a black backpack
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="details-popup-overlay" onClick={toggleMissingPersonDetails}></div>
      </div>

      {/* Header */}
      <header className="header">
        <div className="header-container">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* Mobile Menu Button */}
              <button
                id="mobile-menu-button"
                className="mobile-menu-button"
                onClick={toggleMobileMenu}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                </svg>
              </button>

              <div className="logo-icon">
                <img
                  src="/src/components/assets/logo.jpg"
                  alt="Temple Management Logo"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.onerror = null;
                    target.style.display = 'none';
                  }}
                />
              </div>
              <div>
                <h1 className="header-title">SHREE BOT</h1>
                <p className="header-subtitle">Click an action to continue.</p>
              </div>
            </div>
            <div className="header-actions">
              <button className="notification-btn" onClick={handleCriticalAlert}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
                </svg>
                <span className="notification-dot"></span>
              </button>
              <div className="user-profile">
                <div className="user-avatar">
                  A
                </div>
                <span className="user-name">Admin</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`} id="mobile-menu">
        <div className="mobile-menu-header">
          <div className="flex items-center gap-3">
            <div className="logo-icon">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
              </svg>
            </div>
            <div>
              <h2 className="mobile-menu-title">SHREE BOT</h2>
              <p className="mobile-menu-subtitle">Click an action to continue.</p>
            </div>
          </div>
        </div>
        <div className="mobile-menu-content">
          <h3 className="mobile-menu-section-title">Navigation</h3>
          <ul className="mobile-menu-list">
            <li><a href="#" className="mobile-menu-link active">Dashboard</a></li>
            <li><a href="#" className="mobile-menu-link">Alerts</a></li>
            <li><a href="#" className="mobile-menu-link">Cameras</a></li>
            <li><a href="#" className="mobile-menu-link">Teams</a></li>
            <li><a href="#" className="mobile-menu-link">Reports</a></li>
          </ul>

          <h3 className="mobile-menu-section-title">Quick Actions</h3>
          <div className="mobile-menu-actions">
            <button className="mobile-action-btn emergency" onClick={handleEmergencyBroadcast}>
              <i className="fas fa-broadcast-tower"></i>
              Emergency Broadcast
            </button>
            <button className="mobile-action-btn alert" onClick={handleAlertAllTeams}>
              <i className="fas fa-users"></i>
              Alert All Teams
            </button>
          </div>
        </div>
      </div>

      {/* Overlay for mobile menu */}
      <div
        className={`overlay ${mobileMenuOpen ? 'active' : ''}`}
        id="overlay"
        onClick={toggleMobileMenu}
      ></div>

      {/* Main Content */}
      <main className="main-content">
        {/* Mobile Quick Stats */}
        <div className="mobile-stats">
          <div className="stats-card">
            <div className="flex justify-between items-center mb-3">
              <h3 className="stats-title">Quick Stats</h3>
              <span className="stats-update">Updated just now</span>
            </div>
            <div className="stats-grid-mobile">
              <div className="stat-item critical">
                <p className="stat-label">Critical</p>
                <p className="stat-value">2</p>
              </div>
              <div className="stat-item high">
                <p className="stat-label">High</p>
                <p className="stat-value">5</p>
              </div>
              <div className="stat-item medium">
                <p className="stat-label">Medium</p>
                <p className="stat-value">8</p>
              </div>
              <div className="stat-item response">
                <p className="stat-label">Response</p>
                <p className="stat-value">4.2m</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="stats-overview">
          <div className="stat-card">
            <div className="stat-card-content">
              <div>
                <p className="stat-card-label">Critical Alerts</p>
                <p className="stat-card-value">2</p>
              </div>
              <div className="stat-icon critical">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                </svg>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-card-content">
              <div>
                <p className="stat-card-label">High Priority</p>
                <p className="stat-card-value">5</p>
              </div>
              <div className="stat-icon high">
                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-card-content">
              <div>
                <p className="stat-card-label">Medium Priority</p>
                <p className="stat-card-value">8</p>
              </div>
              <div className="stat-icon medium">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-card-content">
              <div>
                <p className="stat-card-label">Avg Response Time</p>
                <p className="stat-card-value">4.2m</p>
              </div>
              <div className="stat-icon response">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="content-grid">
          {/* Alert Center (Main Column) */}
          <div className="alert-center">
            {/* Missing Person Alert */}
            <div className={`alert-card critical-alert ${isAlertActive('missing-person-alert')}`} id="missing-person-alert">
              <div className="alert-card-content">
                <div className="alert-header">
                  <div className="alert-badge-container">
                    <span className="alert-badge critical">CRITICAL</span>
                    <h3 className="alert-title">Missing Person Alert</h3>
                  </div>
                  <span className="alert-time">2 mins ago</span>
                </div>

                <div className="alert-body">
                  <div className="alert-image">
                    <img
                      src="/src/components/assets/anna.png"
                      alt="Missing person: Dhamodharan, last seen wearing a white shirt and black jeans"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.onerror = null;
                        target.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80';
                      }}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </div>
                  <div className="alert-details">
                    <div className="details-grid">
                      <p className="detail-item"><strong>Name:</strong> Dhamodharan</p>
                      <p className="detail-item"><strong>Last Seen:</strong> Main Block</p>
                      <p className="detail-item"><strong>Time:</strong> 3.00 PM</p>
                      <p className="detail-item"><strong>Clothing:</strong> White shirt, black jeans, white sneakers</p>
                    </div>
                    <div className="alert-status">
                      <span className="status-badge searching">
                        <span className="status-dot"></span>
                        Searching
                      </span>
                      <span className="assigned-team">Assigned to: Security Team A</span>
                    </div>
                  </div>
                </div>

                {/* AI Suggestions Section */}
                <div className="ai-suggestions">
                  <div className="ai-suggestions-header">
                    <div className="ai-icon">
                      <i className="fas fa-robot text-xs"></i>
                    </div>
                    <h4 className="ai-suggestions-title">AI Recommendations</h4>
                  </div>
                  <ul className="ai-suggestions-list">
                    <li className="ai-suggestion-item">
                      <div className="suggestion-bullet"></div>
                      <p className="suggestion-text">Deploy additional security personnel to Gate 2 area for immediate search</p>
                    </li>
                    <li className="ai-suggestion-item">
                      <div className="suggestion-bullet"></div>
                      <p className="suggestion-text">Check CCTV footage from cameras near Gate 2 for last known location</p>
                    </li>
                    <li className="ai-suggestion-item">
                      <div className="suggestion-bullet"></div>
                      <p className="suggestion-text">Send public announcement with person description to all temple areas</p>
                    </li>
                    <li className="ai-suggestion-item">
                      <div className="suggestion-bullet"></div>
                      <p className="suggestion-text">Coordinate with local authorities if person is not found within 15 minutes</p>
                    </li>
                  </ul>
                  <div className="ai-action-buttons">
                    <button className="ai-action-btn proceed" onClick={handleProceed1}>Proceed</button>
                    <button className="ai-action-btn manage" onClick={handleCancel1}>Cancel</button>
                  </div>
                </div>

                <div className="alert-actions">
                  <button className="action-btn primary critical" onClick={handleAlertAllSecurity}>Alert All Security</button>
                  <button className="action-btn primary high" onClick={handleBroadcastAnnouncement}>Broadcast Announcement</button>
                  <button className="action-btn secondary" onClick={toggleMissingPersonDetails}>View Details</button>
                  <button className="action-btn primary success" onClick={handleMarkResolved}>Mark Resolved</button>
                </div>
              </div>
            </div>

            {/* AI Detection Alerts */}
            <div className={`alert-card high-alert ${isAlertActive('crowd-activity-alert')}`} id="crowd-activity-alert">
              <div className="alert-card-content">
                <div className="alert-header">
                  <div className="alert-badge-container">
                    <span className="alert-badge high">HIGH</span>
                    <h3 className="alert-title">AI Detection: Crowd Activity</h3>
                  </div>
                  <span className="alert-time">5 mins ago</span>
                </div>

                <div className="alert-body">
                  <div className="alert-details">
                    <div className="details-list">
                      <p className="detail-item"><strong>Location:</strong> Main Entrance Queue</p>
                      <p className="detail-item"><strong>Crowd Density:</strong> 85% capacity</p>
                      <p className="detail-item"><strong>Estimated Wait:</strong> 45 minutes</p>
                      <p className="detail-item"><strong>Threat Level:</strong> <span className="threat-high">7/10</span></p>
                    </div>
                  </div>
                  <div className="alert-image">
                    <img
                      src="/src/components/assets/crowd.png"
                      alt="Crowded entrance area showing queue"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.onerror = null;
                        target.src = 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80';
                      }}
                    />
                  </div>
                </div>

                {/* AI Suggestions Section */}
                <div className="ai-suggestions">
                  <div className="ai-suggestions-header">
                    <div className="ai-icon">
                      <i className="fas fa-robot text-xs"></i>
                    </div>
                    <h4 className="ai-suggestions-title">AI Recommendations</h4>
                  </div>
                  <ul className="ai-suggestions-list">
                    <li className="ai-suggestion-item">
                      <div className="suggestion-bullet"></div>
                      <p className="suggestion-text">Dispatch security team to investigate the unattended object immediately</p>
                    </li>
                    <li className="ai-suggestion-item">
                      <div className="suggestion-bullet"></div>
                      <p className="suggestion-text">Review camera footage to identify who left the object</p>
                    </li>
                    <li className="ai-suggestion-item">
                      <div className="suggestion-bullet"></div>
                      <p className="suggestion-text">Consider temporarily restricting access to the shrine area</p>
                    </li>
                    <li className="ai-suggestion-item">
                      <div className="suggestion-bullet"></div>
                      <p className="suggestion-text">Prepare emergency protocols in case object poses a threat</p>
                    </li>
                  </ul>
                  <div className="ai-action-buttons">
                    <button className="ai-action-btn proceed" onClick={handleProceed2}>Proceed</button>
                    <button className="ai-action-btn manage" onClick={handleCancel2}>Cancel</button>
                  </div>
                </div>

                <div className="alert-actions">
                  <button className="action-btn primary high" onClick={handleDispatchSecurity}>Dispatch Security</button>
                  <button className="action-btn secondary" onClick={handleViewVideo}>View Video</button>
                  <button className="action-btn secondary" onClick={handleFalsePositive}>False Positive</button>
                </div>
              </div>
            </div>

            {/* AI Detection Alerts */}
            <div className={`alert-card high-alert ${isAlertActive('suspicious-activity-alert')}`} id="suspicious-activity-alert">
              <div className="alert-card-content">
                <div className="alert-header">
                  <div className="alert-badge-container">
                    <span className="alert-badge high">HIGH</span>
                    <h3 className="alert-title">AI Detection: Suspicious Activity</h3>
                  </div>
                  <span className="alert-time">5 mins ago</span>
                </div>

                <div className="alert-body">
                  <div className="alert-image">
                    <div className="image-placeholder video">
                      <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                      </svg>
                    </div>
                  </div>
                  <div className="alert-details">
                    <div className="details-list">
                      <p className="detail-item"><strong>Location:</strong> Shrine Area, Camera 7</p>
                      <p className="detail-item"><strong>Detection:</strong> Unattended object detected</p>
                      <p className="detail-item"><strong>Threat Level:</strong> <span className="threat-high">7/10</span></p>
                      <p className="detail-item"><strong>Duration:</strong> 5 minutes</p>
                    </div>
                  </div>
                </div>

                {/* AI Suggestions Section */}
                <div className="ai-suggestions">
                  <div className="ai-suggestions-header">
                    <div className="ai-icon">
                      <i className="fas fa-robot text-xs"></i>
                    </div>
                    <h4 className="ai-suggestions-title">AI Recommendations</h4>
                  </div>
                  <ul className="ai-suggestions-list">
                    <li className="ai-suggestion-item">
                      <div className="suggestion-bullet"></div>
                      <p className="suggestion-text">Dispatch security team to investigate the unattended object immediately</p>
                    </li>
                    <li className="ai-suggestion-item">
                      <div className="suggestion-bullet"></div>
                      <p className="suggestion-text">Review camera footage to identify who left the object</p>
                    </li>
                    <li className="ai-suggestion-item">
                      <div className="suggestion-bullet"></div>
                      <p className="suggestion-text">Consider temporarily restricting access to the shrine area</p>
                    </li>
                    <li className="ai-suggestion-item">
                      <div className="suggestion-bullet"></div>
                      <p className="suggestion-text">Prepare emergency protocols in case object poses a threat</p>
                    </li>
                  </ul>
                  <div className="ai-action-buttons">
                    <button className="ai-action-btn proceed" onClick={handleProceed3}>Proceed</button>
                    <button className="ai-action-btn manage" onClick={handleCancel3}>Cancel</button>
                  </div>
                </div>

                <div className="alert-actions">
                  <button className="action-btn primary high" onClick={handleDispatchSecurity}>Dispatch Security</button>
                  <button className="action-btn secondary" onClick={handleViewVideo}>View Video</button>
                  <button className="action-btn secondary" onClick={handleFalsePositive}>False Positive</button>
                </div>
              </div>
            </div>

            {/* Low Priority Alert */}
            <div className={`alert-card low-alert ${isAlertActive('schedule-update-alert')}`} id="schedule-update-alert">
              <div className="alert-card-content">
                <div className="alert-header">
                  <div className="alert-badge-container">
                    <span className="alert-badge low">INFO</span>
                    <h3 className="alert-title">Schedule Update: Evening Aarti Time Changed</h3>
                  </div>
                  <span className="alert-time">1 hour ago</span>
                </div>

                <div className="alert-body-simple">
                  <p className="alert-description">
                    Evening Aarti has been rescheduled from 6:00 PM to 6:30 PM due to special ceremony.
                  </p>
                </div>

                {/* AI Suggestions Section */}
                <div className="ai-suggestions">
                  <div className="ai-suggestions-header">
                    <div className="ai-icon">
                      <i className="fas fa-robot text-xs"></i>
                    </div>
                    <h4 className="ai-suggestions-title">AI Recommendations</h4>
                  </div>
                  <ul className="ai-suggestions-list">
                    <li className="ai-suggestion-item">
                      <div className="suggestion-bullet"></div>
                      <p className="suggestion-text">Update digital display boards with new timing information</p>
                    </li>
                    <li className="ai-suggestion-item">
                      <div className="suggestion-bullet"></div>
                      <p className="suggestion-text">Send notification to all temple staff about the schedule change</p>
                    </li>
                    <li className="ai-suggestion-item">
                      <div className="suggestion-bullet"></div>
                      <p className="suggestion-text">Make announcement at regular intervals to inform visitors</p>
                    </li>
                    <li className="ai-suggestion-item">
                      <div className="suggestion-bullet"></div>
                      <p className="suggestion-text">Update temple website and social media with new timing</p>
                    </li>
                  </ul>
                  <div className="ai-action-buttons">
                    <button className="ai-action-btn proceed" onClick={handleProceed4}>Proceed</button>
                    <button className="ai-action-btn manage" onClick={handleCancel4}>Cancel</button>
                  </div>
                </div>

                <div className="alert-actions">
                  <button className="action-btn primary low" onClick={handleAcknowledge}>Acknowledge</button>
                  <button className="action-btn secondary" onClick={handleBroadcastUpdate}>Broadcast Update</button>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="sidebar">
            {/* System Status */}
            <div className="sidebar-card">
              <h3 className="sidebar-title">System Status</h3>
              <div className="status-list">
                <div className="status-item">
                  <span className="status-label">Alert System</span>
                  <span className="status-badge online">
                    <span className="status-dot"></span>
                    Online
                  </span>
                </div>
                <div className="status-item">
                  <span className="status-label">AI Detection</span>
                  <span className="status-badge online">
                    <span className="status-dot"></span>
                    Active
                  </span>
                </div>
                <div className="status-item">
                  <span className="status-label">Camera Network</span>
                  <span className="status-badge online">
                    <span className="status-dot"></span>
                    98% Uptime
                  </span>
                </div>
                <div className="status-item">
                  <span className="status-label">SMS Gateway</span>
                  <span className="status-badge degraded">
                    <span className="status-dot"></span>
                    Degraded
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="sidebar-card">
              <h3 className="sidebar-title">Quick Actions</h3>
              <div className="action-buttons">
                <button className="quick-action-btn emergency" onClick={handleEmergencyBroadcast}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                  </svg>
                  Emergency Broadcast
                </button>
                <button className="quick-action-btn alert" onClick={handleAlertAllTeams}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                  </svg>
                  Alert All Teams
                </button>
                <button className="quick-action-btn analytics" onClick={handleViewAnalytics}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                  </svg>
                  View Analytics
                </button>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="sidebar-card">
              <h3 className="sidebar-title">Recent Activity</h3>
              <div className="activity-list">
                <div className="activity-item">
                  <div className="activity-indicator resolved"></div>
                  <div>
                    <p className="activity-text">Alert resolved: Lost child found</p>
                    <p className="activity-time">15 mins ago</p>
                  </div>
                </div>
                <div className="activity-item">
                  <div className="activity-indicator info"></div>
                  <div>
                    <p className="activity-text">Security Team B checked in</p>
                    <p className="activity-time">22 mins ago</p>
                  </div>
                </div>
                <div className="activity-item">
                  <div className="activity-indicator warning"></div>
                  <div>
                    <p className="activity-text">Medical team dispatched to Gate 3</p>
                    <p className="activity-time">35 mins ago</p>
                  </div>
                </div>
                <div className="activity-item">
                  <div className="activity-indicator resolved"></div>
                  <div>
                    <p className="activity-text">System health check completed</p>
                    <p className="activity-time">1 hour ago</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Active Teams */}
            <div className="sidebar-card">
              <h3 className="sidebar-title">Active Teams</h3>
              <div className="teams-list">
                <div className="team-item">
                  <span className="team-name">Security Team A</span>
                  <span className="status-badge online">
                    <span className="status-dot"></span>
                    Active
                  </span>
                </div>
                <div className="team-item">
                  <span className="team-name">Security Team B</span>
                  <span className="status-badge online">
                    <span className="status-dot"></span>
                    Active
                  </span>
                </div>
                <div className="team-item">
                  <span className="team-name">Medical Team</span>
                  <span className="status-badge degraded">
                    <span className="status-dot"></span>
                    On Call
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Notification Bar */}
      <div className="mobile-nav">
        <div className="nav-items">
          <button className="nav-item active" onClick={handleCriticalAlert}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
            </svg>
            <span className="nav-label">Alerts</span>
          </button>
          <button className="nav-item" onClick={handleViewAnalytics}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
            </svg>
            <span className="nav-label">Reports</span>
          </button>
          <button className="nav-item" onClick={handleViewVideo}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2" />
            </svg>
            <span className="nav-label">Cameras</span>
          </button>
        </div>
      </div>

      <style jsx>{`
        .alert-dashboard {
          background-color: #f9fafb;
          min-height: 100vh;
        }

        /* Agent Styles */
        .agent-container {
          position: fixed;
          left: 20px;
          bottom: 20px;
          z-index: 100;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .agent-image-wrapper {
          position: relative;
          width: 120px;
          height: 120px;
          border-radius: 50%;
          overflow: visible;
          cursor: pointer;
          border: 3px solid rgba(239, 68, 68, 0.8);
          box-shadow: 0 0 20px rgba(239, 68, 68, 0.5);
          transition: all 0.3s ease;
        }

        .agent-image-wrapper:hover {
          transform: scale(1.05);
          box-shadow: 0 0 30px rgba(239, 68, 68, 0.7);
        }

        .circle-wave {
          position: relative;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          overflow: hidden;
        }

        .agent-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 50%;
          position: relative;
          z-index: 2;
        }

        .wave {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          animation: wave 3s linear infinite;
        }

        .wave-1 {
          border: 2px solid rgba(59, 130, 246, 0.6);
        }

        .wave-2 {
          border: 2px solid rgba(34, 197, 94, 0.6);
          width: 130%;
          height: 130%;
          animation-delay: 1s;
        }

        .wave-3 {
          border: 2px solid rgba(249, 115, 22, 0.6);
          width: 160%;
          height: 160%;
          animation-delay: 2s;
        }

        .energy-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          animation: energy 4s linear infinite;
        }

        .ring-1 {
          border: 1px solid rgba(168, 85, 247, 0.4);
          width: 140%;
          height: 140%;
          animation-delay: 0s;
        }

        .ring-2 {
          border: 1px solid rgba(236, 72, 153, 0.4);
          width: 170%;
          height: 170%;
          animation-delay: 1.3s;
        }

        .ring-3 {
          border: 1px solid rgba(245, 158, 11, 0.4);
          width: 200%;
          height: 200%;
          animation-delay: 2.6s;
        }

        .energy-pulse {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(239, 68, 68, 0.3) 0%, transparent 70%);
          animation: pulse 2s ease-in-out infinite;
        }

        .agent-status {
          margin-top: 8px;
          padding: 4px 12px;
          background: rgba(34, 197, 94, 0.9);
          color: white;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 600;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        }

        .agent-message-popup {
          position: fixed;
          left: 160px;
          bottom: 20px;
          background: white;
          border-radius: 12px;
          padding: 16px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
          border-left: 4px solid #3b82f6;
          max-width: 300px;
          z-index: 101;
          animation: slideIn 0.3s ease-out;
        }

        .message-header {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 8px;
          justify-content: space-between;
        }

        .agent-avatar-small {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          object-fit: cover;
        }

        .agent-name {
          font-weight: 600;
          color: #1f2937;
          flex: 1;
        }

        .close-popup-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: #6b7280;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .close-popup-btn:hover {
          color: #374151;
        }

        .message-content {
          color: #4b5563;
          line-height: 1.5;
          margin-bottom: 12px;
        }

        .message-actions {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .message-action-btn {
          padding: 8px 12px;
          background: #f3f4f6;
          border: none;
          border-radius: 6px;
          color: #374151;
          font-size: 12px;
          cursor: pointer;
          transition: background-color 0.2s;
          text-align: left;
        }

        .message-action-btn:hover {
          background: #e5e7eb;
        }

        /* Confirmation Message */
        .confirmation-message {
          position: fixed;
          top: 100px;
          right: 20px;
          background: #10b981;
          color: white;
          padding: 12px 20px;
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          z-index: 1000;
          transform: translateY(-20px);
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
        }

        .confirmation-message.show {
          transform: translateY(0);
          opacity: 1;
          visibility: visible;
        }

        .confirmation-content {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .confirmation-icon {
          width: 20px;
          height: 20px;
        }

        /* Critical Alert Notification */
        .critical-alert-notification {
          position: fixed;
          top: 100px;
          right: 20px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
          border-left: 4px solid #ef4444;
          z-index: 1000;
          max-width: 400px;
          animation: slideInRight 0.3s ease-out;
        }

        .critical-alert-content {
          padding: 1.5rem;
        }

        .critical-alert-icon {
          padding: 0.5rem;
          background: #fef2f2;
          border-radius: 0.5rem;
          flex-shrink: 0;
        }

        .critical-alert-details {
          flex: 1;
          min-width: 0;
        }

        .critical-alert-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 0.5rem;
        }

        .critical-alert-title {
          font-size: 1.125rem;
          font-weight: 600;
          color: #dc2626;
          margin: 0;
        }

        .critical-alert-close {
          padding: 0.25rem;
          background: none;
          border: none;
          cursor: pointer;
          color: #6b7280;
          transition: color 0.2s;
          flex-shrink: 0;
        }

        .critical-alert-close:hover {
          color: #374151;
        }

        .critical-alert-message {
          color: #6b7280;
          margin-bottom: 1rem;
          line-height: 1.5;
        }

        .critical-alert-actions {
          display: flex;
          gap: 0.75rem;
        }

        .critical-alert-btn-primary {
          padding: 0.5rem 1rem;
          background: #dc2626;
          color: white;
          border: none;
          border-radius: 0.375rem;
          font-weight: 500;
          cursor: pointer;
          transition: background-color 0.2s;
        }

        .critical-alert-btn-primary:hover {
          background: #b91c1c;
        }

        .critical-alert-btn-secondary {
          padding: 0.5rem 1rem;
          background: #f3f4f6;
          color: #374151;
          border: none;
          border-radius: 0.375rem;
          font-weight: 500;
          cursor: pointer;
          transition: background-color 0.2s;
        }

        .critical-alert-btn-secondary:hover {
          background: #e5e7eb;
        }

        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        @keyframes slideIn {
          from {
            transform: translateX(-20px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        /* Missing Person Details Popup */
        .details-popup {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
        }

        .details-popup.show {
          opacity: 1;
          visibility: visible;
        }

        .details-popup-content {
          background: white;
          border-radius: 12px;
          padding: 24px;
          max-width: 600px;
          max-height: 80vh;
          overflow-y: auto;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          z-index: 1002;
          position: relative;
          transform: scale(0.9);
          transition: transform 0.3s ease;
        }

        .details-popup.show .details-popup-content {
          transform: scale(1);
        }

        .details-popup-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          padding-bottom: 16px;
          border-bottom: 1px solid #e5e7eb;
        }

        .details-popup-header h3 {
          margin: 0;
          color: #1f2937;
          font-size: 1.5rem;
        }

        .close-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: #6b7280;
          padding: 4px;
        }

        .close-btn:hover {
          color: #374151;
        }

        .details-popup-body {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .detail-section h4 {
          margin: 0 0 12px 0;
          color: #374151;
          font-size: 1.125rem;
        }

        .detail-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 8px;
        }

        .detail-item {
          padding: 8px 0;
          border-bottom: 1px solid #f3f4f6;
        }

        .detail-item:last-child {
          border-bottom: none;
        }

        .details-popup-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.5);
          z-index: 1001;
        }

        .ripple {
          position: absolute;
          border-radius: 50%;
          background: rgba(239, 68, 68, 0.6);
          transform: scale(0);
          animation: ripple 0.6s linear;
        }

        /* Header Styles */
        .header {
          background: white;
          border-bottom: 1px solid #e5e7eb;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          position: sticky;
          top: 0;
          z-index: 40;
        }

        .header-container {
          max-width: 100%;
          margin: 0 auto;
          padding: 1rem 1.5rem;
        }

        .logo-icon {
          padding: 0;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 60px;
          height: 60px;
        }

        .logo-icon img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
        }

        .header-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #1f2937;
          margin: 0;
        }

        .header-subtitle {
          font-size: 0.875rem;
          color: #3b82f6;
          margin: 0;
          font-weight: 600;
          background: linear-gradient(45deg, #3b82f6, #8b5cf6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .notification-btn {
          position: relative;
          padding: 0.5rem;
          border-radius: 0.5rem;
          background: #f3f4f6;
          border: none;
          cursor: pointer;
          transition: background-color 0.2s;
        }

        .notification-btn:hover {
          background: #e5e7eb;
        }

        .notification-dot {
          position: absolute;
          top: 0.5rem;
          right: 0.5rem;
          width: 0.5rem;
          height: 0.5rem;
          background: #ef4444;
          border-radius: 50%;
        }

        .user-profile {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .user-avatar {
          width: 2.5rem;
          height: 2.5rem;
          border-radius: 50%;
          background: #3b82f6;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 600;
        }

        .user-name {
          font-weight: 500;
          color: #374151;
        }

        /* Mobile Menu */
        .mobile-menu-button {
          display: none;
          padding: 0.5rem;
          border-radius: 0.375rem;
          background: #f3f4f6;
          border: none;
          cursor: pointer;
        }

        .mobile-menu {
          position: fixed;
          top: 0;
          left: -100%;
          width: 300px;
          height: 100vh;
          background: white;
          box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
          transition: left 0.3s ease;
          z-index: 50;
        }

        .mobile-menu.active {
          left: 0;
        }

        .mobile-menu-header {
          padding: 1.5rem;
          background: #3b82f6;
          color: white;
        }

        .mobile-menu-title {
          font-size: 1.25rem;
          font-weight: 600;
          margin: 0;
        }

        .mobile-menu-subtitle {
          font-size: 0.875rem;
          opacity: 0.9;
          margin: 0;
          color: #e5e7eb;
        }

        .mobile-menu-content {
          padding: 1.5rem;
        }

        .mobile-menu-section-title {
          font-size: 0.875rem;
          font-weight: 600;
          color: #6b7280;
          margin-bottom: 1rem;
          text-transform: uppercase;
        }

        .mobile-menu-list {
          list-style: none;
          padding: 0;
          margin: 0 0 2rem 0;
        }

        .mobile-menu-link {
          display: block;
          padding: 0.75rem 0;
          color: #374151;
          text-decoration: none;
          border-bottom: 1px solid #f3f4f6;
          transition: color 0.2s;
        }

        .mobile-menu-link.active {
          color: #3b82f6;
          font-weight: 600;
        }

        .mobile-menu-link:hover {
          color: #3b82f6;
        }

        .mobile-menu-actions {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .mobile-action-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1rem;
          border: none;
          border-radius: 0.5rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .mobile-action-btn.emergency {
          background: #fef2f2;
          color: #dc2626;
        }

        .mobile-action-btn.alert {
          background: #fffbeb;
          color: #d97706;
        }

        .overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.5);
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
          z-index: 45;
        }

        .overlay.active {
          opacity: 1;
          visibility: visible;
        }

        /* Main Content */
        .main-content {
          padding: 1.5rem;
        }

        /* Mobile Stats */
        .mobile-stats {
          display: none;
          margin-bottom: 1.5rem;
        }

        .stats-card {
          background: white;
          border-radius: 0.75rem;
          padding: 1.5rem;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        .stats-title {
          font-size: 1.125rem;
          font-weight: 600;
          color: #1f2937;
          margin: 0;
        }

        .stats-update {
          font-size: 0.875rem;
          color: #6b7280;
        }

        .stats-grid-mobile {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
        }

        .stat-item {
          text-align: center;
          padding: 1rem;
          border-radius: 0.5rem;
        }

        .stat-item.critical {
          background: #fef2f2;
        }

        .stat-item.high {
          background: #fffbeb;
        }

        .stat-item.medium {
          background: #f0f9ff;
        }

        .stat-item.response {
          background: #f0fdf4;
        }

        .stat-label {
          font-size: 0.875rem;
          color: #6b7280;
          margin: 0 0 0.5rem 0;
        }

        .stat-value {
          font-size: 1.5rem;
          font-weight: 700;
          margin: 0;
        }

        .stat-item.critical .stat-value {
          color: #dc2626;
        }

        .stat-item.high .stat-value {
          color: #d97706;
        }

        .stat-item.medium .stat-value {
          color: #0ea5e9;
        }

        .stat-item.response .stat-value {
          color: #059669;
        }

        /* Stats Overview */
        .stats-overview {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .stat-card {
          background: white;
          border-radius: 0.75rem;
          padding: 1.5rem;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          border: 1px solid #e5e7eb;
        }

        .stat-card-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .stat-card-label {
          font-size: 0.875rem;
          color: #6b7280;
          margin: 0 0 0.5rem 0;
        }

        .stat-card-value {
          font-size: 2rem;
          font-weight: 700;
          margin: 0;
        }

        .stat-icon {
          padding: 0.75rem;
          border-radius: 0.5rem;
        }

        .stat-icon.critical {
          background: #fef2f2;
        }

        .stat-icon.high {
          background: #fffbeb;
        }

        .stat-icon.medium {
          background: #f0f9ff;
        }

        .stat-icon.response {
          background: #f0fdf4;
        }

        /* Content Grid */
        .content-grid {
          display: grid;
          grid-template-columns: 1fr 350px;
          gap: 2rem;
        }

        /* Alert Center */
        .alert-center {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .alert-card {
          background: white;
          border-radius: 0.75rem;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          border: 1px solid #e5e7eb;
          transition: all 0.3s ease;
        }

        .alert-card.active {
          border-color: #3b82f6;
          box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);
        }

        .alert-card.inactive {
          opacity: 0.7;
        }

        .alert-card.critical-alert {
          border-left: 4px solid #dc2626;
        }

        .alert-card.high-alert {
          border-left: 4px solid #d97706;
        }

        .alert-card.low-alert {
          border-left: 4px solid #0ea5e9;
        }

        .alert-card-content {
          padding: 1.5rem;
        }

        .alert-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1rem;
        }

        .alert-badge-container {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .alert-badge {
          padding: 0.25rem 0.75rem;
          border-radius: 9999px;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
        }

        .alert-badge.critical {
          background: #fef2f2;
          color: #dc2626;
        }

        .alert-badge.high {
          background: #fffbeb;
          color: #d97706;
        }

        .alert-badge.low {
          background: #f0f9ff;
          color: #0ea5e9;
        }

        .alert-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: #1f2937;
          margin: 0;
        }

        .alert-time {
          font-size: 0.875rem;
          color: #6b7280;
        }

        .alert-body {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .alert-image {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .alert-image img {
          width: 100%;
          height: 10rem;
          object-fit: cover;
          border-radius: 0.5rem;
        }

        .image-placeholder {
          width: 100%;
          height: 10rem;
          background: #f9fafb;
          border: 2px dashed #d1d5db;
          border-radius: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .alert-details {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .details-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem;
        }

        .details-list {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .detail-item {
          margin: 0;
          color: #374151;
        }

        .detail-item strong {
          color: #1f2937;
        }

        .threat-high {
          color: #dc2626;
          font-weight: 600;
        }

        .alert-status {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-top: 1rem;
        }

        .status-badge {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.25rem 0.75rem;
          background: #f0f9ff;
          color: #0c4a6e;
          border-radius: 9999px;
          font-size: 0.875rem;
          font-weight: 500;
        }

        .status-badge.searching {
          background: #fffbeb;
          color: #92400e;
        }

        .status-dot {
          width: 0.5rem;
          height: 0.5rem;
          border-radius: 50%;
          background: currentColor;
        }

        .assigned-team {
          font-size: 0.875rem;
          color: #6b7280;
        }

        .alert-body-simple {
          margin-bottom: 1.5rem;
        }

        .alert-description {
          color: #374151;
          line-height: 1.6;
          margin: 0;
        }

        /* AI Suggestions */
        .ai-suggestions {
          background: #f8fafc;
          border-radius: 0.5rem;
          padding: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .ai-suggestions-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1rem;
        }

        .ai-icon {
          width: 2rem;
          height: 2rem;
          background: #3b82f6;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .ai-suggestions-title {
          font-size: 1.125rem;
          font-weight: 600;
          color: #1f2937;
          margin: 0;
        }

        .ai-suggestions-list {
          list-style: none;
          padding: 0;
          margin: 0 0 1.5rem 0;
        }

        .ai-suggestion-item {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          padding: 0.75rem 0;
          border-bottom: 1px solid #e2e8f0;
        }

        .ai-suggestion-item:last-child {
          border-bottom: none;
        }

        .suggestion-bullet {
          width: 0.5rem;
          height: 0.5rem;
          background: #3b82f6;
          border-radius: 50%;
          margin-top: 0.375rem;
          flex-shrink: 0;
        }

        .suggestion-text {
          color: #374151;
          line-height: 1.5;
          margin: 0;
        }

        .ai-action-buttons {
          display: flex;
          gap: 0.75rem;
        }

        .ai-action-btn {
          padding: 0.5rem 1rem;
          border: none;
          border-radius: 0.375rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .ai-action-btn.proceed {
          background: #3b82f6;
          color: white;
        }

        .ai-action-btn.manage {
          background: #f3f4f6;
          color: #374151;
        }

        /* Alert Actions */
        .alert-actions {
          display: flex;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .action-btn {
          padding: 0.5rem 1rem;
          border: none;
          border-radius: 0.375rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .action-btn.primary {
          color: white;
        }

        .action-btn.primary.critical {
          background: #dc2626;
        }

        .action-btn.primary.high {
          background: #d97706;
        }

        .action-btn.primary.low {
          background: #0ea5e9;
        }

        .action-btn.primary.success {
          background: #059669;
        }

        .action-btn.secondary {
          background: #f3f4f6;
          color: #374151;
        }

        /* Sidebar */
        .sidebar {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .sidebar-card {
          background: white;
          border-radius: 0.75rem;
          padding: 1.5rem;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          border: 1px solid #e5e7eb;
        }

        .sidebar-title {
          font-size: 1.125rem;
          font-weight: 600;
          color: #1f2937;
          margin: 0 0 1rem 0;
        }

        .status-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .status-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .status-label {
          color: #374151;
          font-size: 0.875rem;
        }

        .status-badge {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.25rem 0.75rem;
          border-radius: 9999px;
          font-size: 0.75rem;
          font-weight: 500;
        }

        .status-badge.online {
          background: #f0fdf4;
          color: #166534;
        }

        .status-badge.degraded {
          background: #fffbeb;
          color: #92400e;
        }

        .action-buttons {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .quick-action-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1rem;
          border: none;
          border-radius: 0.5rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .quick-action-btn.emergency {
          background: #fef2f2;
          color: #dc2626;
        }

        .quick-action-btn.alert {
          background: #fffbeb;
          color: #d97706;
        }

        .quick-action-btn.analytics {
          background: #f0f9ff;
          color: #0c4a6e;
        }

        .activity-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .activity-item {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
        }

        .activity-indicator {
          width: 0.5rem;
          height: 0.5rem;
          border-radius: 50%;
          margin-top: 0.375rem;
          flex-shrink: 0;
        }

        .activity-indicator.resolved {
          background: #059669;
        }

        .activity-indicator.info {
          background: #3b82f6;
        }

        .activity-indicator.warning {
          background: #d97706;
        }

        .activity-text {
          font-size: 0.875rem;
          color: #374151;
          margin: 0 0 0.25rem 0;
        }

        .activity-time {
          font-size: 0.75rem;
          color: #6b7280;
          margin: 0;
        }

        .teams-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .team-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .team-name {
          font-size: 0.875rem;
          color: #374151;
        }

        /* Mobile Navigation */
        .mobile-nav {
          display: none;
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          background: white;
          border-top: 1px solid #e5e7eb;
          z-index: 40;
        }

        .nav-items {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
        }

        .nav-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.25rem;
          padding: 0.75rem;
          background: none;
          border: none;
          cursor: pointer;
          transition: background-color 0.2s;
        }

        .nav-item.active {
          color: #3b82f6;
        }

        .nav-label {
          font-size: 0.75rem;
        }

        /* Animations */
        @keyframes ripple {
          to {
            transform: scale(4);
            opacity: 0;
          }
        }

        @keyframes wave {
          0% {
            width: 100%;
            height: 100%;
            opacity: 1;
          }
          100% {
            width: 200%;
            height: 200%;
            opacity: 0;
          }
        }

        @keyframes energy {
          0%, 100% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
          50% {
            opacity: 0.5;
            transform: translate(-50%, -50%) scale(1.1);
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 0.5;
            transform: translate(-50%, -50%) scale(1);
          }
          50% {
            opacity: 0.8;
            transform: translate(-50%, -50%) scale(1.05);
          }
        }

        @keyframes pulse-border {
          0%, 100% { border-color: rgba(239, 68, 68, 1); }
          50% { border-color: rgba(239, 68, 68, 0.5); }
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .content-grid {
            grid-template-columns: 1fr;
          }
          
          .sidebar {
            display: none;
          }
          
          .stats-overview {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .header-container {
            padding: 1rem;
          }
          
          .header-title {
            font-size: 1.25rem;
          }
          
          .mobile-menu-button {
            display: block;
          }
          
          .user-name {
            display: none;
          }
          
          .stats-overview {
            grid-template-columns: 1fr;
          }
          
          .mobile-stats {
            display: block;
          }
          
          .alert-body {
            grid-template-columns: 1fr;
          }
          
          .alert-actions {
            flex-direction: column;
          }
          
          .mobile-nav {
            display: block;
          }

          .critical-alert-notification {
            top: 80px;
            right: 10px;
            left: 10px;
            max-width: none;
          }

          .agent-message-popup {
            left: 20px;
            right: 20px;
            max-width: none;
            bottom: 100px;
          }

          .agent-container {
            left: 10px;
            bottom: 10px;
          }

          .agent-image-wrapper {
            width: 80px;
            height: 80px;
          }
        }

        @media (max-width: 640px) {
          .main-content {
            padding: 1rem;
          }
          
          .stats-grid-mobile {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .ai-action-buttons {
            flex-direction: column;
          }

          .critical-alert-actions {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
};

export default AlertDashboard;