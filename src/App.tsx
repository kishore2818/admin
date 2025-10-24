


// // // import React, { useState } from 'react';
// // // import Sidebar from './components/Sidebar';
// // // import EmergencyAlerts from './components/EmergencyAlerts';
// // // import CongestionHeatmap from './components/CongestionHeatmap';
// // // import ParkingGrid from './components/ParkingGrid';
// // // import QueueManagement from './components/QueueManagement';
// // // import MobileAppStats from './components/MobileAppStats';
// // // import MissingPersonMonitor from './components/MissingPersonMonitor';
// // // import DisabledAssistance from './components/DisabledAssistance';
// // // import KioskIntegration from './components/KioskIntegration';
// // // import AgentButton from './components/AgentButton';
// // // import LiveCrowdDetection from './components/LiveCrowdDetection';
// // // import AlertDashboard from './components/AlertDashboard'; // Add this import
// // // import { useRealTimeData } from './hooks/useRealTimeData';

// // // function App() {
// // //   const [activeItem, setActiveItem] = useState('dashboard');
// // //   const [showAlertDashboard, setShowAlertDashboard] = useState(false); // Add this state
// // //   const {
// // //     zones,
// // //     alerts,
// // //     parkingSpaces,
// // //     parkingStats,
// // //     queues,
// // //     mobileStats,
// // //     missingPersons,
// // //     assistanceRequests,
// // //     kioskActivities,
// // //     dismissAlert,
// // //   } = useRealTimeData();

// // //   const renderMainContent = () => {
// // //     // If AlertDashboard is shown, display it as full page
// // //     if (showAlertDashboard) {
// // //       return (
// // //         <div className="relative">
// // //           <AlertDashboard />
// // //           {/* Cancel/Back Button */}
// // //           <button
// // //             onClick={() => setShowAlertDashboard(false)}
// // //             className="fixed top-4 right-4 z-50 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 transition-all duration-200"
// // //           >
// // //             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// // //               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
// // //             </svg>
// // //             Back to Dashboard
// // //           </button>
// // //         </div>
// // //       );
// // //     }

// // //     switch (activeItem) {
// // //       case 'dashboard':
// // //         return (
// // //           <div className="space-y-6">
// // //             <EmergencyAlerts alerts={alerts} onDismiss={dismissAlert} />
            
// // //             <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
// // //               <CongestionHeatmap zones={zones} />
// // //               <QueueManagement queues={queues} />
// // //             </div>

// // //             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
// // //               <ParkingGrid spaces={parkingSpaces} stats={parkingStats} />
// // //               <KioskIntegration 
// // //                 activities={kioskActivities} 
// // //                 onlineKiosks={8} 
// // //                 totalKiosks={10} 
// // //               />
// // //             </div>

// // //             {/* Mobile App Statistics Section - Moved to bottom */}
// // //             <MobileAppStats stats={mobileStats} />
// // //           </div>
// // //         );
      
// // //       case 'crowd':
// // //         return (
// // //           <LiveCrowdDetection />
// // //         );
      
// // //       case 'parking':
// // //         return (
// // //           <div className="space-y-6">
// // //             <ParkingGrid spaces={parkingSpaces} stats={parkingStats} />
// // //           </div>
// // //         );
      
// // //       case 'missing':
// // //         return (
// // //           <div className="space-y-6">
// // //             <EmergencyAlerts 
// // //               alerts={alerts.filter(alert => alert.type === 'missing')} 
// // //               onDismiss={dismissAlert} 
// // //             />
// // //             <MissingPersonMonitor persons={missingPersons} />
// // //           </div>
// // //         );
      
// // //       case 'disabled':
// // //         return (
// // //           <div className="space-y-6">
// // //             <DisabledAssistance requests={assistanceRequests} />
// // //           </div>
// // //         );
      
// // //       case 'emergency':
// // //         return (
// // //           <div className="space-y-6">
// // //             <EmergencyAlerts alerts={alerts} onDismiss={dismissAlert} />
// // //             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
// // //               <MissingPersonMonitor persons={missingPersons} />
// // //               <DisabledAssistance requests={assistanceRequests} />
// // //             </div>
// // //           </div>
// // //         );
      
// // //       default:
// // //         return (
// // //           <div className="flex items-center justify-center h-64">
// // //             <div className="text-center">
// // //               <h2 className="text-2xl font-bold text-gray-800 mb-2">
// // //                 {activeItem.charAt(0).toUpperCase() + activeItem.slice(1)} Management
// // //               </h2>
// // //               <p className="text-gray-600">This section is under development.</p>
// // //             </div>
// // //           </div>
// // //         );
// // //     }
// // //   };

// // //   return (
// // //     <div className="min-h-screen bg-gray-50 flex">
// // //       <Sidebar activeItem={activeItem} onItemClick={setActiveItem} />
      
// // //       <main className="flex-1 ml-64 p-6">
// // //         <div className="max-w-7xl mx-auto">
// // //           {!showAlertDashboard && (
// // //             <div className="mb-6">
// // //               <h1 className="text-3xl font-bold text-gray-800">Temple Management Dashboard</h1>
// // //               <p className="text-gray-600 mt-1">
// // //                 Real-time monitoring and management system
// // //               </p>
// // //             </div>
// // //           )}

// // //           {renderMainContent()}
// // //         </div>
// // //       </main>

// // //       {/* Modified AgentButton to open AlertDashboard */}
// // //       <AgentButton onOpenAlertDashboard={() => setShowAlertDashboard(true)} />
// // //     </div>
// // //   );
// // // }

// // // export default App;






// // import React, { useState, useRef } from 'react';
// // import Sidebar from './components/Sidebar';
// // import EmergencyAlerts from './components/EmergencyAlerts';
// // import CongestionHeatmap from './components/CongestionHeatmap';
// // import ParkingGrid from './components/ParkingGrid';
// // import QueueManagement from './components/QueueManagement';
// // import MobileAppStats from './components/MobileAppStats';
// // import MissingPersonMonitor from './components/MissingPersonMonitor';
// // import DisabledAssistance from './components/DisabledAssistance';
// // import KioskIntegration from './components/KioskIntegration';
// // import AgentButton from './components/AgentButton';
// // import LiveCrowdDetection from './components/LiveCrowdDetection';
// // import AlertDashboard from './components/AlertDashboard';
// // import { useRealTimeData } from './hooks/useRealTimeData';

// // function App() {
// //   const [activeItem, setActiveItem] = useState('dashboard');
// //   const [showAlertDashboard, setShowAlertDashboard] = useState(false);
// //   const [agentMessageVisible, setAgentMessageVisible] = useState(false);
// //   const [agentMessage, setAgentMessage] = useState('');
  
// //   const agentImageWrapperRef = useRef<HTMLDivElement>(null);

// //   const {
// //     zones,
// //     alerts,
// //     parkingSpaces,
// //     parkingStats,
// //     queues,
// //     mobileStats,
// //     missingPersons,
// //     assistanceRequests,
// //     kioskActivities,
// //     dismissAlert,
// //   } = useRealTimeData();

// //   // Function to create ripple effect
// //   const createRipple = (event: React.MouseEvent) => {
// //     if (!agentImageWrapperRef.current) return;
    
// //     const ripple = document.createElement('span');
// //     const rect = agentImageWrapperRef.current.getBoundingClientRect();
// //     const size = Math.max(rect.width, rect.height);
// //     const x = event.clientX - rect.left - size / 2;
// //     const y = event.clientY - rect.top - size / 2;
    
// //     ripple.style.width = ripple.style.height = size + 'px';
// //     ripple.style.left = x + 'px';
// //     ripple.style.top = y + 'px';
// //     ripple.classList.add('ripple');
    
// //     agentImageWrapperRef.current.appendChild(ripple);
    
// //     setTimeout(() => {
// //       ripple.remove();
// //     }, 600);
// //   };

// //   // Function to show agent message
// //   const showAgentMessage = (message: string) => {
// //     setAgentMessage(message);
// //     setAgentMessageVisible(true);
    
// //     // Auto-hide the message after 5 seconds
// //     setTimeout(() => {
// //       setAgentMessageVisible(false);
// //     }, 5000);
// //   };

// //   const renderMainContent = () => {
// //     // If AlertDashboard is shown, display it as full page
// //     if (showAlertDashboard) {
// //       return (
// //         <div className="relative">
// //           <AlertDashboard />
// //           {/* Cancel/Back Button */}
// //           <button
// //             onClick={() => setShowAlertDashboard(false)}
// //             className="fixed top-4 right-4 z-50 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 transition-all duration-200"
// //           >
// //             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
// //             </svg>
// //             Back to Dashboard
// //           </button>
// //         </div>
// //       );
// //     }

// //     switch (activeItem) {
// //       case 'dashboard':
// //         return (
// //           <div className="space-y-6">
// //             <EmergencyAlerts alerts={alerts} onDismiss={dismissAlert} />
            
// //             <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
// //               <CongestionHeatmap zones={zones} />
// //               <QueueManagement queues={queues} />
// //             </div>

// //             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
// //               <ParkingGrid spaces={parkingSpaces} stats={parkingStats} />
// //               <KioskIntegration 
// //                 activities={kioskActivities} 
// //                 onlineKiosks={8} 
// //                 totalKiosks={10} 
// //               />
// //             </div>

// //             {/* Mobile App Statistics Section - Moved to bottom */}
// //             <MobileAppStats stats={mobileStats} />
// //           </div>
// //         );
      
// //       case 'crowd':
// //         return (
// //           <LiveCrowdDetection />
// //         );
      
// //       case 'parking':
// //         return (
// //           <div className="space-y-6">
// //             <ParkingGrid spaces={parkingSpaces} stats={parkingStats} />
// //           </div>
// //         );
      
// //       case 'missing':
// //         return (
// //           <div className="space-y-6">
// //             <EmergencyAlerts 
// //               alerts={alerts.filter(alert => alert.type === 'missing')} 
// //               onDismiss={dismissAlert} 
// //             />
// //             <MissingPersonMonitor persons={missingPersons} />
// //           </div>
// //         );
      
// //       case 'disabled':
// //         return (
// //           <div className="space-y-6">
// //             <DisabledAssistance requests={assistanceRequests} />
// //           </div>
// //         );
      
// //       case 'emergency':
// //         return (
// //           <div className="space-y-6">
// //             <EmergencyAlerts alerts={alerts} onDismiss={dismissAlert} />
// //             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
// //               <MissingPersonMonitor persons={missingPersons} />
// //               <DisabledAssistance requests={assistanceRequests} />
// //             </div>
// //           </div>
// //         );
      
// //       default:
// //         return (
// //           <div className="flex items-center justify-center h-64">
// //             <div className="text-center">
// //               <h2 className="text-2xl font-bold text-gray-800 mb-2">
// //                 {activeItem.charAt(0).toUpperCase() + activeItem.slice(1)} Management
// //               </h2>
// //               <p className="text-gray-600">This section is under development.</p>
// //             </div>
// //           </div>
// //         );
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen bg-gray-50 flex">
// //       <Sidebar activeItem={activeItem} onItemClick={setActiveItem} />
      
// //       <main className="flex-1 ml-64 p-6">
// //         <div className="max-w-7xl mx-auto">
// //           {!showAlertDashboard && (
// //             <div className="mb-6">
// //               <h1 className="text-3xl font-bold text-gray-800">Temple Management Dashboard</h1>
// //               <p className="text-gray-600 mt-1">
// //                 Real-time monitoring and management system
// //               </p>
// //             </div>
// //           )}

// //           {renderMainContent()}
// //         </div>
// //       </main>

// //       {/* Modified AgentButton to open AlertDashboard */}
// //       <AgentButton onOpenAlertDashboard={() => setShowAlertDashboard(true)} />

// //       {/* Enhanced Agent Section */}
// //       <div className="agent-container">
// //         <div 
// //           className="agent-image-wrapper" 
// //           ref={agentImageWrapperRef}
// //           onClick={createRipple}
// //         >
// //           <div className="circle-wave">
// //             <img 
// //               src="/src/components/assets/agent.jpg" 
// //               alt="Security Agent" 
// //               className="agent-image" 
// //               onError={(e) => {
// //                 const target = e.target as HTMLImageElement;
// //                 target.onerror = null;
// //                 target.src = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80';
// //               }}
// //             />
// //             <div className="wave"></div>
// //             <div className="wave"></div>
// //             <div className="wave"></div>
// //           </div>
// //           <div className="energy-ring"></div>
// //           <div className="energy-ring"></div>
// //           <div className="energy-ring"></div>
// //           <div className="energy-pulse"></div>
// //         </div>
// //         <div className="agent-status">Online</div>
// //       </div>

// //       {/* Agent Message Popup */}
// //       <div 
// //         className={`agent-message-popup ${agentMessageVisible ? 'show' : ''}`}
// //       >
// //         <div className="message-header">
// //           <img 
// //             src="/src/components/assets/agent.jpg" 
// //             alt="Security Agent" 
// //             className="agent-avatar-small" 
// //             onError={(e) => {
// //               const target = e.target as HTMLImageElement;
// //               target.onerror = null;
// //               target.src = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80';
// //             }}
// //           />
// //           <span className="agent-name">Security Agent</span>
// //         </div>
// //         <div className="message-content">
// //           {agentMessage}
// //         </div>
// //       </div>

// //       <style jsx>{`
// //         .agent-container {
// //           position: fixed;
// //           left: 20px;
// //           bottom: 20px;
// //           z-index: 100;
// //           display: flex;
// //           flex-direction: column;
// //           align-items: center;
// //         }

// //         .agent-image-wrapper {
// //           position: relative;
// //           width: 120px;
// //           height: 120px;
// //           border-radius: 50%;
// //           overflow: visible;
// //           cursor: pointer;
// //           border: 3px solid rgba(59, 130, 246, 0.8);
// //           box-shadow: 0 0 20px rgba(59, 130, 246, 0.5);
// //           transition: all 0.3s ease;
// //         }

// //         .agent-image-wrapper:hover {
// //           transform: scale(1.05);
// //           box-shadow: 0 0 30px rgba(59, 130, 246, 0.7);
// //         }

// //         .circle-wave {
// //           position: relative;
// //           width: 100%;
// //           height: 100%;
// //           border-radius: 50%;
// //           overflow: hidden;
// //         }

// //         .agent-image {
// //           width: 100%;
// //           height: 100%;
// //           object-fit: cover;
// //           border-radius: 50%;
// //           position: relative;
// //           z-index: 2;
// //         }

// //         .wave {
// //           position: absolute;
// //           top: 50%;
// //           left: 50%;
// //           transform: translate(-50%, -50%);
// //           border: 2px solid rgba(59, 130, 246, 0.6);
// //           border-radius: 50%;
// //           animation: wave 3s linear infinite;
// //         }

// //         .wave:nth-child(2) {
// //           width: 130%;
// //           height: 130%;
// //           animation-delay: 1s;
// //         }

// //         .wave:nth-child(3) {
// //           width: 160%;
// //           height: 160%;
// //           animation-delay: 2s;
// //         }

// //         .energy-ring {
// //           position: absolute;
// //           top: 50%;
// //           left: 50%;
// //           transform: translate(-50%, -50%);
// //           border: 1px solid rgba(34, 197, 94, 0.4);
// //           border-radius: 50%;
// //           animation: energy 4s linear infinite;
// //         }

// //         .energy-ring:nth-child(1) {
// //           width: 140%;
// //           height: 140%;
// //           animation-delay: 0s;
// //         }

// //         .energy-ring:nth-child(2) {
// //           width: 170%;
// //           height: 170%;
// //           animation-delay: 1.3s;
// //         }

// //         .energy-ring:nth-child(3) {
// //           width: 200%;
// //           height: 200%;
// //           animation-delay: 2.6s;
// //         }

// //         .energy-pulse {
// //           position: absolute;
// //           top: 50%;
// //           left: 50%;
// //           transform: translate(-50%, -50%);
// //           width: 100%;
// //           height: 100%;
// //           border-radius: 50%;
// //           background: radial-gradient(circle, rgba(34, 197, 94, 0.3) 0%, transparent 70%);
// //           animation: pulse 2s ease-in-out infinite;
// //         }

// //         .agent-status {
// //           margin-top: 8px;
// //           padding: 4px 12px;
// //           background: rgba(34, 197, 94, 0.9);
// //           color: white;
// //           border-radius: 12px;
// //           font-size: 12px;
// //           font-weight: 600;
// //           box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
// //         }

// //         .agent-message-popup {
// //           position: fixed;
// //           left: 160px;
// //           bottom: 20px;
// //           background: white;
// //           border-radius: 12px;
// //           padding: 16px;
// //           box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
// //           border-left: 4px solid #3b82f6;
// //           max-width: 300px;
// //           transform: translateX(-20px);
// //           opacity: 0;
// //           visibility: hidden;
// //           transition: all 0.3s ease;
// //           z-index: 101;
// //         }

// //         .agent-message-popup.show {
// //           transform: translateX(0);
// //           opacity: 1;
// //           visibility: visible;
// //         }

// //         .message-header {
// //           display: flex;
// //           align-items: center;
// //           gap: 8px;
// //           margin-bottom: 8px;
// //         }

// //         .agent-avatar-small {
// //           width: 32px;
// //           height: 32px;
// //           border-radius: 50%;
// //           object-fit: cover;
// //         }

// //         .agent-name {
// //           font-weight: 600;
// //           color: #1f2937;
// //         }

// //         .message-content {
// //           color: #4b5563;
// //           line-height: 1.5;
// //         }

// //         .ripple {
// //           position: absolute;
// //           border-radius: 50%;
// //           background: rgba(255, 255, 255, 0.6);
// //           transform: scale(0);
// //           animation: ripple 0.6s linear;
// //         }

// //         @keyframes ripple {
// //           to {
// //             transform: scale(4);
// //             opacity: 0;
// //           }
// //         }

// //         @keyframes wave {
// //           0% {
// //             width: 100%;
// //             height: 100%;
// //             opacity: 1;
// //           }
// //           100% {
// //             width: 200%;
// //             height: 200%;
// //             opacity: 0;
// //           }
// //         }

// //         @keyframes energy {
// //           0%, 100% {
// //             opacity: 1;
// //             transform: translate(-50%, -50%) scale(1);
// //           }
// //           50% {
// //             opacity: 0.5;
// //             transform: translate(-50%, -50%) scale(1.1);
// //           }
// //         }

// //         @keyframes pulse {
// //           0%, 100% {
// //             opacity: 0.5;
// //             transform: translate(-50%, -50%) scale(1);
// //           }
// //           50% {
// //             opacity: 0.8;
// //             transform: translate(-50%, -50%) scale(1.05);
// //           }
// //         }
// //       `}</style>
// //     </div>
// //   );
// // }

// // export default App;





// import React, { useState, useRef } from 'react';
// import Sidebar from './components/Sidebar';
// import EmergencyAlerts from './components/EmergencyAlerts';
// import CongestionHeatmap from './components/CongestionHeatmap';
// import ParkingGrid from './components/ParkingGrid';
// import QueueManagement from './components/QueueManagement';
// import MobileAppStats from './components/MobileAppStats';
// import MissingPersonMonitor from './components/MissingPersonMonitor';
// import DisabledAssistance from './components/DisabledAssistance';
// import KioskIntegration from './components/KioskIntegration';
// import AgentButton from './components/AgentButton';
// import LiveCrowdDetection from './components/LiveCrowdDetection';
// import AlertDashboard from './components/AlertDashboard';
// import { useRealTimeData } from './hooks/useRealTimeData';

// function App() {
//   const [activeItem, setActiveItem] = useState('dashboard');
//   const [showAlertDashboard, setShowAlertDashboard] = useState(false);
//   const [agentMessageVisible, setAgentMessageVisible] = useState(false);
//   const [agentMessage, setAgentMessage] = useState('');
  
//   const agentImageWrapperRef = useRef<HTMLDivElement>(null);

//   const {
//     zones,
//     alerts,
//     parkingSpaces,
//     parkingStats,
//     queues,
//     mobileStats,
//     missingPersons,
//     assistanceRequests,
//     kioskActivities,
//     dismissAlert,
//   } = useRealTimeData();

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

//   // Function to handle agent image click - redirect to AlertDashboard
//   const handleAgentClick = (event: React.MouseEvent) => {
//     createRipple(event);
//     setShowAlertDashboard(true);
    
//     // Show a message when opening AlertDashboard
//     showAgentMessage("Opening Security Alert Dashboard...");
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

//   const renderMainContent = () => {
//     // If AlertDashboard is shown, display it as full page
//     if (showAlertDashboard) {
//       return (
//         <div className="relative">
//           <AlertDashboard />
//           {/* Cancel/Back Button */}
//           <button
//             onClick={() => setShowAlertDashboard(false)}
//             className="fixed top-4 right-4 z-50 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 transition-all duration-200"
//           >
//             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
//             </svg>
//             Back to Dashboard
//           </button>
//         </div>
//       );
//     }

//     switch (activeItem) {
//       case 'dashboard':
//         return (
//           <div className="space-y-6">
//             <EmergencyAlerts alerts={alerts} onDismiss={dismissAlert} />
            
//             <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
//               <CongestionHeatmap zones={zones} />
//               <QueueManagement queues={queues} />
//             </div>

//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//               <ParkingGrid spaces={parkingSpaces} stats={parkingStats} />
//               <KioskIntegration 
//                 activities={kioskActivities} 
//                 onlineKiosks={8} 
//                 totalKiosks={10} 
//               />
//             </div>

//             {/* Mobile App Statistics Section - Moved to bottom */}
//             <MobileAppStats stats={mobileStats} />
//           </div>
//         );
      
//       case 'crowd':
//         return (
//           <LiveCrowdDetection />
//         );
      
//       case 'parking':
//         return (
//           <div className="space-y-6">
//             <ParkingGrid spaces={parkingSpaces} stats={parkingStats} />
//           </div>
//         );
      
//       case 'missing':
//         return (
//           <div className="space-y-6">
//             <EmergencyAlerts 
//               alerts={alerts.filter(alert => alert.type === 'missing')} 
//               onDismiss={dismissAlert} 
//             />
//             <MissingPersonMonitor persons={missingPersons} />
//           </div>
//         );
      
//       case 'disabled':
//         return (
//           <div className="space-y-6">
//             <DisabledAssistance requests={assistanceRequests} />
//           </div>
//         );
      
//       case 'emergency':
//         return (
//           <div className="space-y-6">
//             <EmergencyAlerts alerts={alerts} onDismiss={dismissAlert} />
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//               <MissingPersonMonitor persons={missingPersons} />
//               <DisabledAssistance requests={assistanceRequests} />
//             </div>
//           </div>
//         );
      
//       default:
//         return (
//           <div className="flex items-center justify-center h-64">
//             <div className="text-center">
//               <h2 className="text-2xl font-bold text-gray-800 mb-2">
//                 {activeItem.charAt(0).toUpperCase() + activeItem.slice(1)} Management
//               </h2>
//               <p className="text-gray-600">This section is under development.</p>
//             </div>
//           </div>
//         );
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 flex">
//       <Sidebar activeItem={activeItem} onItemClick={setActiveItem} />
      
//       <main className="flex-1 ml-64 p-6">
//         <div className="max-w-7xl mx-auto">
//           {!showAlertDashboard && (
//             <div className="mb-6">
//               <h1 className="text-3xl font-bold text-gray-800">Temple Management Dashboard</h1>
//               <p className="text-gray-600 mt-1">
//                 Real-time monitoring and management system
//               </p>
//             </div>
//           )}

//           {renderMainContent()}
//         </div>
//       </main>

//       {/* Modified AgentButton to open AlertDashboard */}
//       <AgentButton onOpenAlertDashboard={() => setShowAlertDashboard(true)} />

//       {/* Enhanced Agent Section */}
//       {!showAlertDashboard && (
//         <div className="agent-container">
//           <div 
//             className="agent-image-wrapper" 
//             ref={agentImageWrapperRef}
//             onClick={handleAgentClick}
//           >
//             <div className="circle-wave">
//               <img 
//                 src="/src/components/assets/agent.jpg" 
//                 alt="Security Agent" 
//                 className="agent-image" 
//                 onError={(e) => {
//                   const target = e.target as HTMLImageElement;
//                   target.onerror = null;
//                   target.src = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80';
//                 }}
//               />
//               <div className="wave wave-1"></div>
//               <div className="wave wave-2"></div>
//               <div className="wave wave-3"></div>
//             </div>
//             <div className="energy-ring ring-1"></div>
//             <div className="energy-ring ring-2"></div>
//             <div className="energy-ring ring-3"></div>
//             <div className="energy-pulse"></div>
//           </div>
//           <div className="agent-status">Click to Open Alerts</div>
//         </div>
//       )}

//       {/* Agent Message Popup */}
//       <div 
//         className={`agent-message-popup ${agentMessageVisible ? 'show' : ''}`}
//       >
//         <div className="message-header">
//           <img 
//             src="/src/components/assets/agent.jpg" 
//             alt="Security Agent" 
//             className="agent-avatar-small" 
//             onError={(e) => {
//               const target = e.target as HTMLImageElement;
//               target.onerror = null;
//               target.src = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80';
//             }}
//           />
//           <span className="agent-name">Security Agent</span>
//         </div>
//         <div className="message-content">
//           {agentMessage}
//         </div>
//       </div>

//       <style jsx>{`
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
//           border: 2px solid rgba(59, 130, 246, 0.6); /* Blue */
//         }

//         .wave-2 {
//           border: 2px solid rgba(34, 197, 94, 0.6); /* Green */
//           width: 130%;
//           height: 130%;
//           animation-delay: 1s;
//         }

//         .wave-3 {
//           border: 2px solid rgba(249, 115, 22, 0.6); /* Orange */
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
//           border: 1px solid rgba(168, 85, 247, 0.4); /* Purple */
//           width: 140%;
//           height: 140%;
//           animation-delay: 0s;
//         }

//         .ring-2 {
//           border: 1px solid rgba(236, 72, 153, 0.4); /* Pink */
//           width: 170%;
//           height: 170%;
//           animation-delay: 1.3s;
//         }

//         .ring-3 {
//           border: 1px solid rgba(245, 158, 11, 0.4); /* Amber */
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
//           background: rgba(239, 68, 68, 0.9);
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
//           border-left: 4px solid #ef4444;
//           max-width: 300px;
//           transform: translateX(-20px);
//           opacity: 0;
//           visibility: hidden;
//           transition: all 0.3s ease;
//           z-index: 101;
//         }

//         .agent-message-popup.show {
//           transform: translateX(0);
//           opacity: 1;
//           visibility: visible;
//         }

//         .message-header {
//           display: flex;
//           align-items: center;
//           gap: 8px;
//           margin-bottom: 8px;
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
//         }

//         .message-content {
//           color: #4b5563;
//           line-height: 1.5;
//         }

//         .ripple {
//           position: absolute;
//           border-radius: 50%;
//           background: rgba(239, 68, 68, 0.6);
//           transform: scale(0);
//           animation: ripple 0.6s linear;
//         }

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
//       `}</style>
//     </div>
//   );
// }

// export default App;







import React, { useState, useRef } from 'react';
import Sidebar from './components/Sidebar';
import EmergencyAlerts from './components/EmergencyAlerts';
import CongestionHeatmap from './components/CongestionHeatmap';
import ParkingGrid from './components/ParkingGrid';
import QueueManagement from './components/QueueManagement';
import MobileAppStats from './components/MobileAppStats';
import MissingPersonMonitor from './components/MissingPersonMonitor';
import DisabledAssistance from './components/DisabledAssistance';
import KioskIntegration from './components/KioskIntegration';
import AgentButton from './components/AgentButton';
import LiveCrowdDetection from './components/LiveCrowdDetection';
import AlertDashboard from './components/AlertDashboard';
import ChatBot from './components/ChatBot'; // Add this import
import { useRealTimeData } from './hooks/useRealTimeData';

function App() {
  const [activeItem, setActiveItem] = useState('dashboard');
  const [showAlertDashboard, setShowAlertDashboard] = useState(false);
  const [showChatBot, setShowChatBot] = useState(false); // Add this state
  const [agentMessageVisible, setAgentMessageVisible] = useState(false);
  const [agentMessage, setAgentMessage] = useState('');
  
  const agentImageWrapperRef = useRef<HTMLDivElement>(null);

  const {
    zones,
    alerts,
    parkingSpaces,
    parkingStats,
    queues,
    mobileStats,
    missingPersons,
    assistanceRequests,
    kioskActivities,
    dismissAlert,
  } = useRealTimeData();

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

  // Function to handle agent image click - redirect to AlertDashboard
  const handleAgentClick = (event: React.MouseEvent) => {
    createRipple(event);
    setShowAlertDashboard(true);
    
    // Show a message when opening AlertDashboard
    showAgentMessage("Opening Security Alert Dashboard...");
  };

  // Function to handle chatbot toggle
  const handleChatBotToggle = () => {
    setShowChatBot(!showChatBot);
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

  const renderMainContent = () => {
    // If AlertDashboard is shown, display it as full page
    if (showAlertDashboard) {
      return (
        <div className="relative">
          <AlertDashboard />
          {/* Cancel/Back Button */}
          <button
            onClick={() => setShowAlertDashboard(false)}
            className="fixed top-4 right-4 z-50 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 transition-all duration-200"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
            Back to Dashboard
          </button>
        </div>
      );
    }

    switch (activeItem) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <EmergencyAlerts alerts={alerts} onDismiss={dismissAlert} />
            
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <CongestionHeatmap zones={zones} />
              <QueueManagement queues={queues} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ParkingGrid spaces={parkingSpaces} stats={parkingStats} />
              <KioskIntegration 
                activities={kioskActivities} 
                onlineKiosks={8} 
                totalKiosks={10} 
              />
            </div>

            {/* Mobile App Statistics Section - Moved to bottom */}
            <MobileAppStats stats={mobileStats} />
          </div>
        );
      
      case 'crowd':
        return (
          <LiveCrowdDetection />
        );
      
      case 'parking':
        return (
          <div className="space-y-6">
            <ParkingGrid spaces={parkingSpaces} stats={parkingStats} />
          </div>
        );
      
      case 'missing':
        return (
          <div className="space-y-6">
            <EmergencyAlerts 
              alerts={alerts.filter(alert => alert.type === 'missing')} 
              onDismiss={dismissAlert} 
            />
            <MissingPersonMonitor persons={missingPersons} />
          </div>
        );
      
      case 'disabled':
        return (
          <div className="space-y-6">
            <DisabledAssistance requests={assistanceRequests} />
          </div>
        );
      
      case 'emergency':
        return (
          <div className="space-y-6">
            <EmergencyAlerts alerts={alerts} onDismiss={dismissAlert} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <MissingPersonMonitor persons={missingPersons} />
              <DisabledAssistance requests={assistanceRequests} />
            </div>
          </div>
        );
      
      default:
        return (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {activeItem.charAt(0).toUpperCase() + activeItem.slice(1)} Management
              </h2>
              <p className="text-gray-600">This section is under development.</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar activeItem={activeItem} onItemClick={setActiveItem} />
      
      <main className="flex-1 ml-64 p-6">
        <div className="max-w-7xl mx-auto">
          {!showAlertDashboard && (
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-800">Temple Management Dashboard</h1>
              <p className="text-gray-600 mt-1">
                Real-time monitoring and management system
              </p>
            </div>
          )}

          {renderMainContent()}
        </div>
      </main>

      {/* Modified AgentButton to open AlertDashboard */}
      <AgentButton onOpenAlertDashboard={() => setShowAlertDashboard(true)} />

      {/* ChatBot Toggle Button */}
      <div className="chatbot-toggle-container">
        <button 
          onClick={handleChatBotToggle}
          className="chatbot-toggle-button"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </button>
      </div>

      {/* ChatBot Component */}
      <ChatBot isOpen={showChatBot} onClose={() => setShowChatBot(false)} />

      {/* Enhanced Agent Section */}
      {!showAlertDashboard && (
        <div className="agent-container">
          <div 
            className="agent-image-wrapper" 
            ref={agentImageWrapperRef}
            onClick={handleAgentClick}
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
          <div className="agent-status">Click to Open Alerts</div>
        </div>
      )}

      {/* Agent Message Popup */}
      <div 
        className={`agent-message-popup ${agentMessageVisible ? 'show' : ''}`}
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
          <span className="agent-name">Security Agent</span>
        </div>
        <div className="message-content">
          {agentMessage}
        </div>
      </div>

      <style tsx>{`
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
          border: 2px solid rgba(59, 130, 246, 0.6); /* Blue */
        }

        .wave-2 {
          border: 2px solid rgba(34, 197, 94, 0.6); /* Green */
          width: 130%;
          height: 130%;
          animation-delay: 1s;
        }

        .wave-3 {
          border: 2px solid rgba(249, 115, 22, 0.6); /* Orange */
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
          border: 1px solid rgba(168, 85, 247, 0.4); /* Purple */
          width: 140%;
          height: 140%;
          animation-delay: 0s;
        }

        .ring-2 {
          border: 1px solid rgba(236, 72, 153, 0.4); /* Pink */
          width: 170%;
          height: 170%;
          animation-delay: 1.3s;
        }

        .ring-3 {
          border: 1px solid rgba(245, 158, 11, 0.4); /* Amber */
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
          background: rgba(239, 68, 68, 0.9);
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
          border-left: 4px solid #ef4444;
          max-width: 300px;
          transform: translateX(-20px);
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
          z-index: 101;
        }

        .agent-message-popup.show {
          transform: translateX(0);
          opacity: 1;
          visibility: visible;
        }

        .message-header {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 8px;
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
        }

        .message-content {
          color: #4b5563;
          line-height: 1.5;
        }

        .chatbot-toggle-container {
          position: fixed;
          right: 20px;
          bottom: 20px;
          z-index: 100;
        }

        .chatbot-toggle-button {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border: none;
          color: white;
          cursor: pointer;
          box-shadow: 0 8px 25px rgba(102, 126, 234, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .chatbot-toggle-button:hover {
          transform: scale(1.1);
          box-shadow: 0 12px 30px rgba(102, 126, 234, 0.6);
        }

        .ripple {
          position: absolute;
          border-radius: 50%;
          background: rgba(239, 68, 68, 0.6);
          transform: scale(0);
          animation: ripple 0.6s linear;
        }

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
      `}</style>
    </div>
  );
}

export default App;