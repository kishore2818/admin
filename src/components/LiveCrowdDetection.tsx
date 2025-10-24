



// import React, { useState, useEffect } from 'react';
// import { Camera, Users, AlertTriangle, Eye, RefreshCw, Download, ZoomIn } from 'lucide-react';

// interface DetectedPerson {
//   id: string;
//   x: number;
//   y: number;
//   confidence: number;
//   type: 'person' | 'child' | 'elderly' | 'disabled';
//   imageUrl: string; // URL to the captured image from database
//   timestamp: string;
//   boundingBox: {
//     x: number;
//     y: number;
//     width: number;
//     height: number;
//   };
// }

// interface CameraFeed {
//   id: string;
//   name: string;
//   location: string;
//   status: 'online' | 'offline' | 'maintenance';
//   personCount: number;
//   detectedPersons: DetectedPerson[];
//   lastUpdate: string;
//   alertLevel: 'low' | 'medium' | 'high';
//   liveFeedUrl: string; // URL for live camera feed
// }

// export default function LiveCrowdDetection() {
//   const [selectedCamera, setSelectedCamera] = useState('cam1');
//   const [isRefreshing, setIsRefreshing] = useState(false);
//   const [selectedImage, setSelectedImage] = useState<string | null>(null);
//   const [showImageModal, setShowImageModal] = useState(false);
  
//   const [cameras] = useState<CameraFeed[]>([
//     {
//       id: 'cam1',
//       name: 'Main Entrance',
//       location: 'Gate 1 - Primary Entry',
//       status: 'online',
//       personCount: 47,
//       liveFeedUrl: 'https://pbs.twimg.com/media/ERSOo_xU8AQMnQ4?format=jpg',
//       detectedPersons: [
//         { 
//           id: '1', 
//           x: 120, 
//           y: 80, 
//           confidence: 0.95, 
//           type: 'person',
//           imageUrl: 'https://res.cloudinary.com/dprwjya79/image/upload/v1759311768/WhatsApp_Image_2025-10-01_at_13.50.18_189551d3_toyulb.jpg',
//           timestamp: '2024-01-15T10:30:00Z',
//           boundingBox: { x: 120, y: 80, width: 40, height: 80 }
//         },
//         { 
//           id: '2', 
//           x: 200, 
//           y: 150, 
//           confidence: 0.88, 
//           type: 'child',
//           imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6TKRM4NnQwqRbSd1yjGckUiEBB0NH_AHIow&s',
//           timestamp: '2024-01-15T10:30:01Z',
//           boundingBox: { x: 200, y: 150, width: 35, height: 70 }
//         },
//         // Add more detected persons with image URLs...
//       ],
//       lastUpdate: '2 seconds ago',
//       alertLevel: 'high',
//     },
//     {
//       id: 'cam2',
//       name: 'Prayer Hall',
//       location: 'Main Temple Area',
//       status: 'online',
//       personCount: 156,
//       liveFeedUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGQP13tddSPKGLDGizeH5EbZNIBxPgL10y7g&s',
//       detectedPersons: [
//         { 
//           id: '6', 
//           x: 150, 
//           y: 100, 
//           confidence: 0.94, 
//           type: 'person',
//           imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
//           timestamp: '2024-01-15T10:29:58Z',
//           boundingBox: { x: 150, y: 100, width: 40, height: 80 }
//         },
//         // Add more detected persons...
//       ],
//       lastUpdate: '1 second ago',
//       alertLevel: 'high',
//     },
//     {
//     id: 'cam3',
//     name: 'Parking Lot',
//     location: 'North Side - Parking Area',
//     status: 'offline',
//     personCount: 0,
//     liveFeedUrl: 'https://th-i.thgim.com/public/incoming/t8uw6t/article69026702.ece/alternates/FREE_1200/Tourist%20Vehicle%20parking1.jpg',
//     detectedPersons: [],
//     lastUpdate: '5 minutes ago',
//     alertLevel: 'low',
//   },
//   {
//     id: 'cam4',
//     name: 'Dining Hall',
//     location: 'South Block - Dining Area',
//     status: 'online',
//     personCount: 89,
//     liveFeedUrl: 'https://akm-img-a-in.tosshub.com/indiatoday/images/photogallery/201611/8_112316011918_0.jpg?VersionId=W8i.v0A6ktkE2TOXaJLgPD6zv.g17Igd&size=686:*',
//     detectedPersons: [
//       { 
//         id: '11', 
//         x: 250, 
//         y: 130, 
//         confidence: 0.91, 
//         type: 'person',
//         imageUrl: 'https://res.cloudinary.com/dprwjya79/image/upload/v1759315649/WhatsApp_Image_2025-10-01_at_16.17.21_30244f10_dljomo.jpg',
//         timestamp: '2024-01-15T10:31:12Z',
//         boundingBox: { x: 250, y: 130, width: 45, height: 85 }
//       },
//       { 
//         id: '12', 
//         x: 300, 
//         y: 170, 
//         confidence: 0.87, 
//         type: 'person',
//         imageUrl: 'https://randomuser.me/api/portraits/women/45.jpg',
//         timestamp: '2024-01-15T10:31:14Z',
//         boundingBox: { x: 300, y: 170, width: 40, height: 80 }
//       }
//     ],
//     lastUpdate: '3 seconds ago',
//     alertLevel: 'medium',
//   }
//     // Add other cameras with liveFeedUrl and detected persons with imageUrl...
//   ]);

//   const selectedCameraData = cameras.find(cam => cam.id === selectedCamera);

//   const getPersonTypeColor = (type: string) => {
//     switch (type) {
//       case 'child': return 'bg-blue-500';
//       case 'elderly': return 'bg-purple-500';
//       case 'disabled': return 'bg-orange-500';
//       default: return 'bg-green-500';
//     }
//   };

//   const getAlertLevelColor = (level: string) => {
//     switch (level) {
//       case 'high': return 'text-red-600 bg-red-100';
//       case 'medium': return 'text-amber-600 bg-amber-100';
//       default: return 'text-green-600 bg-green-100';
//     }
//   };

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case 'online': return 'text-green-600 bg-green-100';
//       case 'offline': return 'text-red-600 bg-red-100';
//       default: return 'text-amber-600 bg-amber-100';
//     }
//   };

//   const handleRefresh = () => {
//     setIsRefreshing(true);
//     // In a real app, this would fetch new data from your API
//     setTimeout(() => setIsRefreshing(false), 1000);
//   };

//   const handleImageClick = (imageUrl: string) => {
//     setSelectedImage(imageUrl);
//     setShowImageModal(true);
//   };

//   const downloadImage = (imageUrl: string, personId: string) => {
//     // Create a temporary anchor element to trigger download
//     const link = document.createElement('a');
//     link.href = imageUrl;
//     link.download = `detected-person-${personId}.jpg`;
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   // Simulate real-time updates
//   useEffect(() => {
//     const interval = setInterval(() => {
//       // In a real app, this would fetch new camera data from your backend
//       // and update the cameras state with new detected persons and images
//     }, 5000);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h2 className="text-2xl font-bold text-gray-800">Live Crowd Detection</h2>
//           <p className="text-gray-600">AI-powered real-time person detection and counting</p>
//         </div>
//         <button
//           onClick={handleRefresh}
//           className={`flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors ${
//             isRefreshing ? 'animate-pulse' : ''
//           }`}
//         >
//           <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
//           <span>Refresh</span>
//         </button>
//       </div>

//       {/* Camera Grid */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         {cameras.map((camera) => (
//           <div
//             key={camera.id}
//             onClick={() => setSelectedCamera(camera.id)}
//             className={`bg-white rounded-lg shadow-lg p-4 cursor-pointer transition-all duration-200 hover:shadow-xl ${
//               selectedCamera === camera.id ? 'ring-2 ring-blue-500 bg-blue-50' : ''
//             }`}
//           >
//             <div className="flex items-center justify-between mb-3">
//               <div className="flex items-center space-x-2">
//                 <Camera className="w-5 h-5 text-gray-600" />
//                 <h3 className="font-semibold text-gray-800">{camera.name}</h3>
//               </div>
//               <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(camera.status)}`}>
//                 {camera.status.toUpperCase()}
//               </span>
//             </div>
            
//             <p className="text-sm text-gray-600 mb-3">{camera.location}</p>
            
//             <div className="flex items-center justify-between">
//               <div className="flex items-center space-x-2">
//                 <Users className="w-4 h-4 text-blue-600" />
//                 <span className="text-lg font-bold text-blue-600">{camera.personCount}</span>
//                 <span className="text-sm text-gray-600">detected</span>
//               </div>
//               <span className={`px-2 py-1 rounded-full text-xs ${getAlertLevelColor(camera.alertLevel)}`}>
//                 {camera.alertLevel.toUpperCase()}
//               </span>
//             </div>
            
//             <div className="text-xs text-gray-500 mt-2">
//               Last update: {camera.lastUpdate}
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Selected Camera Detail View */}
//       {selectedCameraData && (
//         <div className="bg-white rounded-lg shadow-lg p-6">
//           <div className="flex items-center justify-between mb-4">
//             <div>
//               <h3 className="text-xl font-semibold text-gray-800">{selectedCameraData.name}</h3>
//               <p className="text-gray-600">{selectedCameraData.location}</p>
//             </div>
//             <div className="flex items-center space-x-4">
//               <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(selectedCameraData.status)}`}>
//                 {selectedCameraData.status.toUpperCase()}
//               </span>
//               <span className={`px-3 py-1 rounded-full text-sm ${getAlertLevelColor(selectedCameraData.alertLevel)}`}>
//                 Alert: {selectedCameraData.alertLevel.toUpperCase()}
//               </span>
//             </div>
//           </div>

//           {/* Live Camera Feed with Detected Persons */}
//           <div className="relative bg-gray-900 rounded-lg overflow-hidden mb-6" style={{ height: '400px' }}>
//             {/* Live camera feed background */}
//             <img 
//               src={selectedCameraData.liveFeedUrl} 
//               alt={`Live feed from ${selectedCameraData.name}`}
//               className="w-full h-full object-cover"
//             />
            
//             {/* Detection boxes over live feed */}
//             {selectedCameraData.detectedPersons.map((person) => (
//               <div
//                 key={person.id}
//                 className="absolute border-2 border-green-400 bg-green-400 bg-opacity-20"
//                 style={{
//                   left: `${person.boundingBox.x}px`,
//                   top: `${person.boundingBox.y}px`,
//                   width: `${person.boundingBox.width}px`,
//                   height: `${person.boundingBox.height}px`,
//                 }}
//               >
//                 <div className="absolute -top-6 left-0 bg-green-400 text-black text-xs px-1 rounded">
//                   {person.type} ({Math.round(person.confidence * 100)}%)
//                 </div>
//                 <div className={`absolute top-1 left-1 w-2 h-2 rounded-full ${getPersonTypeColor(person.type)}`}></div>
//               </div>
//             ))}
            
//             {/* Camera info overlay */}
//             <div className="absolute top-4 left-4 bg-black bg-opacity-70 text-white px-3 py-2 rounded">
//               <div className="flex items-center space-x-2">
//                 <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
//                 <span className="text-sm font-medium">LIVE</span>
//               </div>
//             </div>
            
//             {/* Person count overlay */}
//             <div className="absolute top-4 right-4 bg-black bg-opacity-70 text-white px-3 py-2 rounded">
//               <div className="flex items-center space-x-2">
//                 <Users className="w-4 h-4" />
//                 <span className="text-lg font-bold">{selectedCameraData.personCount}</span>
//               </div>
//             </div>
//           </div>

//           {/* Captured Images Gallery */}
//           <div className="mb-6">
//             <h4 className="text-lg font-semibold text-gray-800 mb-4">Recently Detected Persons</h4>
//             <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
//               {selectedCameraData.detectedPersons.map((person) => (
//                 <div key={person.id} className="relative group">
//                   <div className="bg-white rounded-lg shadow-md overflow-hidden border-2 border-transparent group-hover:border-blue-500 transition-all duration-200">
//                     <img 
//                       src={person.imageUrl} 
//                       alt={`Detected ${person.type}`}
//                       className="w-full h-24 object-cover cursor-pointer"
//                       onClick={() => handleImageClick(person.imageUrl)}
//                     />
//                     <div className="p-2">
//                       <div className="flex items-center justify-between">
//                         <span className={`text-xs px-1 rounded ${getPersonTypeColor(person.type).replace('bg-', 'text-').replace('500', '700')} ${getPersonTypeColor(person.type).replace('500', '100')}`}>
//                           {person.type}
//                         </span>
//                         <span className="text-xs text-gray-500">
//                           {Math.round(person.confidence * 100)}%
//                         </span>
//                       </div>
//                       <div className="text-xs text-gray-500 mt-1">
//                         {new Date(person.timestamp).toLocaleTimeString()}
//                       </div>
//                     </div>
//                   </div>
//                   <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
//                     <button
//                       onClick={() => downloadImage(person.imageUrl, person.id)}
//                       className="bg-blue-600 text-white p-1 rounded hover:bg-blue-700"
//                       title="Download image"
//                     >
//                       <Download className="w-3 h-3" />
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Detection Statistics */}
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
//             <div className="bg-green-50 rounded-lg p-3 text-center">
//               <div className="text-lg font-bold text-green-600">
//                 {selectedCameraData.detectedPersons.filter(p => p.type === 'person').length}
//               </div>
//               <div className="text-sm text-gray-600">Adults</div>
//             </div>
//             <div className="bg-blue-50 rounded-lg p-3 text-center">
//               <div className="text-lg font-bold text-blue-600">
//                 {selectedCameraData.detectedPersons.filter(p => p.type === 'child').length}
//               </div>
//               <div className="text-sm text-gray-600">Children</div>
//             </div>
//             <div className="bg-purple-50 rounded-lg p-3 text-center">
//               <div className="text-lg font-bold text-purple-600">
//                 {selectedCameraData.detectedPersons.filter(p => p.type === 'elderly').length}
//               </div>
//               <div className="text-sm text-gray-600">Elderly</div>
//             </div>
//             <div className="bg-orange-50 rounded-lg p-3 text-center">
//               <div className="text-lg font-bold text-orange-600">
//                 {selectedCameraData.detectedPersons.filter(p => p.type === 'disabled').length}
//               </div>
//               <div className="text-sm text-gray-600">Disabled</div>
//             </div>
//           </div>

//           {/* Legend */}
//           <div className="flex items-center justify-center space-x-6 text-sm">
//             <div className="flex items-center space-x-2">
//               <div className="w-3 h-3 bg-green-500 rounded-full"></div>
//               <span>Adults</span>
//             </div>
//             <div className="flex items-center space-x-2">
//               <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
//               <span>Children</span>
//             </div>
//             <div className="flex items-center space-x-2">
//               <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
//               <span>Elderly</span>
//             </div>
//             <div className="flex items-center space-x-2">
//               <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
//               <span>Disabled</span>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Image Modal */}
//       {showImageModal && selectedImage && (
//         <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-lg max-w-4xl max-h-full overflow-auto">
//             <div className="p-4 border-b flex justify-between items-center">
//               <h3 className="text-lg font-semibold">Detected Person</h3>
//               <button
//                 onClick={() => setShowImageModal(false)}
//                 className="text-gray-500 hover:text-gray-700"
//               >
//                 ✕
//               </button>
//             </div>
//             <div className="p-4">
//               <img 
//                 src={selectedImage} 
//                 alt="Detected person" 
//                 className="max-w-full h-auto rounded"
//               />
//             </div>
//             <div className="p-4 border-t flex justify-end space-x-2">
//               <button
//                 onClick={() => downloadImage(selectedImage, 'enlarged')}
//                 className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//               >
//                 <Download className="w-4 h-4" />
//                 <span>Download</span>
//               </button>
//               <button
//                 onClick={() => setShowImageModal(false)}
//                 className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }




import React, { useState, useEffect, useRef } from 'react';
import { 
  Camera, 
  Users, 
  AlertTriangle, 
  Eye, 
  RefreshCw, 
  Download, 
  ZoomIn, 
  Filter,
  Search,
  Settings,
  Play,
  Pause,
  Maximize2,
  Minimize2,
  BarChart3,
  Clock,
  MapPin,
  Shield
} from 'lucide-react';

interface DetectedPerson {
  id: string;
  x: number;
  y: number;
  confidence: number;
  type: 'person' | 'child' | 'elderly' | 'disabled';
  imageUrl: string;
  timestamp: string;
  boundingBox: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  age?: number;
  gender?: 'male' | 'female';
  trackingId?: string;
}

interface CameraFeed {
  id: string;
  name: string;
  location: string;
  status: 'online' | 'offline' | 'maintenance';
  personCount: number;
  detectedPersons: DetectedPerson[];
  lastUpdate: string;
  alertLevel: 'low' | 'medium' | 'high';
  liveFeedUrl: string;
  capacity: number;
  coordinates: { lat: number; lng: number };
}

export default function LiveCrowdDetection() {
  const [selectedCamera, setSelectedCamera] = useState('cam1');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [showImageModal, setShowImageModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [isPlaying, setIsPlaying] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const videoRef = useRef<HTMLDivElement>(null);
  
  const [cameras, setCameras] = useState<CameraFeed[]>([
    {
      id: 'cam1',
      name: 'Main Entrance',
      location: 'Gate 1 - Primary Entry',
      status: 'online',
      personCount: 147,
      capacity: 200,
      liveFeedUrl: 'https://pbs.twimg.com/media/ERSOo_xU8AQMnQ4?format=jpg',
      coordinates: { lat: 12.9716, lng: 77.5946 },
      detectedPersons: [
        { 
          id: '1', 
          x: 120, 
          y: 80, 
          confidence: 0.95, 
          type: 'person',
          age: 35,
          gender: 'male',
          trackingId: 'TRK001',
          imageUrl: 'https://res.cloudinary.com/dprwjya79/image/upload/v1759311768/WhatsApp_Image_2025-10-01_at_13.50.18_189551d3_toyulb.jpg',
          timestamp: '2024-01-15T10:30:00Z',
          boundingBox: { x: 120, y: 80, width: 40, height: 80 }
        },
        { 
          id: '2', 
          x: 200, 
          y: 150, 
          confidence: 0.88, 
          type: 'child',
          age: 8,
          gender: 'female',
          trackingId: 'TRK002',
          imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6TKRM4NnQwqRbSd1yjGckUiEBB0NH_AHIow&s',
          timestamp: '2024-01-15T10:30:01Z',
          boundingBox: { x: 200, y: 150, width: 35, height: 70 }
        },
        { 
          id: '3', 
          x: 300, 
          y: 200, 
          confidence: 0.92, 
          type: 'elderly',
          age: 72,
          gender: 'male',
          trackingId: 'TRK003',
          imageUrl: 'https://images.unsplash.com/photo-1584302179602-e4819bb92daa?w=150&h=150&fit=crop&crop=face',
          timestamp: '2024-01-15T10:30:02Z',
          boundingBox: { x: 300, y: 200, width: 38, height: 75 }
        },
        { 
          id: '4', 
          x: 400, 
          y: 120, 
          confidence: 0.85, 
          type: 'disabled',
          age: 45,
          gender: 'female',
          trackingId: 'TRK004',
          imageUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
          timestamp: '2024-01-15T10:30:03Z',
          boundingBox: { x: 400, y: 120, width: 42, height: 82 }
        }
      ],
      lastUpdate: '2 seconds ago',
      alertLevel: 'high',
    },
    {
      id: 'cam2',
      name: 'Prayer Hall',
      location: 'Main Temple Area',
      status: 'online',
      personCount: 256,
      capacity: 300,
      liveFeedUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGQP13tddSPKGLDGizeH5EbZNIBxPgL10y7g&s',
      coordinates: { lat: 12.9717, lng: 77.5947 },
      detectedPersons: [
        { 
          id: '6', 
          x: 150, 
          y: 100, 
          confidence: 0.94, 
          type: 'person',
          age: 28,
          gender: 'female',
          trackingId: 'TRK006',
          imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
          timestamp: '2024-01-15T10:29:58Z',
          boundingBox: { x: 150, y: 100, width: 40, height: 80 }
        },
        { 
          id: '7', 
          x: 250, 
          y: 180, 
          confidence: 0.91, 
          type: 'person',
          age: 42,
          gender: 'male',
          trackingId: 'TRK007',
          imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
          timestamp: '2024-01-15T10:29:59Z',
          boundingBox: { x: 250, y: 180, width: 45, height: 85 }
        }
      ],
      lastUpdate: '1 second ago',
      alertLevel: 'high',
    },
    {
      id: 'cam3',
      name: 'Parking Lot',
      location: 'North Side - Parking Area',
      status: 'offline',
      personCount: 0,
      capacity: 150,
      liveFeedUrl: 'https://th-i.thgim.com/public/incoming/t8uw6t/article69026702.ece/alternates/FREE_1200/Tourist%20Vehicle%20parking1.jpg',
      coordinates: { lat: 12.9718, lng: 77.5948 },
      detectedPersons: [],
      lastUpdate: '5 minutes ago',
      alertLevel: 'low',
    },
    {
      id: 'cam4',
      name: 'Dining Hall',
      location: 'South Block - Dining Area',
      status: 'online',
      personCount: 189,
      capacity: 250,
      liveFeedUrl: 'https://akm-img-a-in.tosshub.com/indiatoday/images/photogallery/201611/8_112316011918_0.jpg?VersionId=W8i.v0A6ktkE2TOXaJLgPD6zv.g17Igd&size=686:*',
      coordinates: { lat: 12.9715, lng: 77.5945 },
      detectedPersons: [
        { 
          id: '11', 
          x: 250, 
          y: 130, 
          confidence: 0.91, 
          type: 'person',
          age: 31,
          gender: 'male',
          trackingId: 'TRK011',
          imageUrl: 'https://res.cloudinary.com/dprwjya79/image/upload/v1759315649/WhatsApp_Image_2025-10-01_at_16.17.21_30244f10_dljomo.jpg',
          timestamp: '2024-01-15T10:31:12Z',
          boundingBox: { x: 250, y: 130, width: 45, height: 85 }
        },
        { 
          id: '12', 
          x: 300, 
          y: 170, 
          confidence: 0.87, 
          type: 'person',
          age: 26,
          gender: 'female',
          trackingId: 'TRK012',
          imageUrl: 'https://randomuser.me/api/portraits/women/45.jpg',
          timestamp: '2024-01-15T10:31:14Z',
          boundingBox: { x: 300, y: 170, width: 40, height: 80 }
        }
      ],
      lastUpdate: '3 seconds ago',
      alertLevel: 'medium',
    }
  ]);

  const selectedCameraData = cameras.find(cam => cam.id === selectedCamera);

  // Filter detected persons based on search and filter criteria
  const filteredPersons = selectedCameraData?.detectedPersons.filter(person => {
    const matchesSearch = person.trackingId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         person.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || person.type === filterType;
    return matchesSearch && matchesFilter;
  }) || [];

  const getPersonTypeColor = (type: string) => {
    switch (type) {
      case 'child': return 'bg-blue-500 border-blue-400';
      case 'elderly': return 'bg-purple-500 border-purple-400';
      case 'disabled': return 'bg-orange-500 border-orange-400';
      default: return 'bg-green-500 border-green-400';
    }
  };

  const getPersonTypeTextColor = (type: string) => {
    switch (type) {
      case 'child': return 'text-blue-700 bg-blue-100';
      case 'elderly': return 'text-purple-700 bg-purple-100';
      case 'disabled': return 'text-orange-700 bg-orange-100';
      default: return 'text-green-700 bg-green-100';
    }
  };

  const getAlertLevelColor = (level: string) => {
    switch (level) {
      case 'high': return 'text-red-700 bg-red-100 border-red-200';
      case 'medium': return 'text-amber-700 bg-amber-100 border-amber-200';
      default: return 'text-green-700 bg-green-100 border-green-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'text-green-700 bg-green-100 border-green-200';
      case 'offline': return 'text-red-700 bg-red-100 border-red-200';
      default: return 'text-amber-700 bg-amber-100 border-amber-200';
    }
  };

  const getCapacityPercentage = (camera: CameraFeed) => {
    return Math.min(100, (camera.personCount / camera.capacity) * 100);
  };

  const getCapacityColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-red-500';
    if (percentage >= 70) return 'bg-amber-500';
    return 'bg-green-500';
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setIsRefreshing(false);
      // In real app, update camera data here
    }, 1000);
  };

  const handleImageClick = (imageUrl: string) => {
    setSelectedImage(imageUrl);
    setShowImageModal(true);
  };

  const downloadImage = (imageUrl: string, personId: string) => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `detected-person-${personId}-${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const toggleFullscreen = () => {
    if (!videoRef.current) return;
    
    if (!isFullscreen) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
    setIsFullscreen(!isFullscreen);
  };

  const exportData = () => {
    const data = {
      timestamp: new Date().toISOString(),
      camera: selectedCameraData?.name,
      detectedPersons: filteredPersons
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `crowd-data-${selectedCameraData?.name}-${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Simulate real-time updates
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      setCameras(prev => prev.map(camera => {
        if (camera.status !== 'online') return camera;
        
        // Simulate small changes in person count
        const change = Math.floor(Math.random() * 5) - 2; // -2 to +2
        const newCount = Math.max(0, camera.personCount + change);
        
        return {
          ...camera,
          personCount: newCount,
          lastUpdate: 'just now',
          alertLevel: newCount > camera.capacity * 0.9 ? 'high' : 
                     newCount > camera.capacity * 0.7 ? 'medium' : 'low'
        };
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, [autoRefresh]);

  // Handle fullscreen change
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  return (
    <div className="space-y-6 p-4 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Live Crowd Detection</h2>
            <p className="text-gray-600">AI-powered real-time monitoring and analytics</p>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setShowAnalytics(!showAnalytics)}
            className="flex items-center space-x-2 px-4 py-2 bg-white text-gray-700 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors"
          >
            <BarChart3 className="w-4 h-4" />
            <span>Analytics</span>
          </button>
          <button
            onClick={exportData}
            className="flex items-center space-x-2 px-4 py-2 bg-white text-gray-700 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export Data</span>
          </button>
          <button
            onClick={handleRefresh}
            className={`flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors ${
              isRefreshing ? 'animate-pulse' : ''
            }`}
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by ID or type..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Types</option>
              <option value="person">Adults</option>
              <option value="child">Children</option>
              <option value="elderly">Elderly</option>
              <option value="disabled">Disabled</option>
            </select>
          </div>
          
          <div className="flex items-center space-x-4">
            <label className="flex items-center space-x-2 text-sm text-gray-600">
              <input
                type="checkbox"
                checked={autoRefresh}
                onChange={(e) => setAutoRefresh(e.target.checked)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span>Auto Refresh</span>
            </label>
            
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center space-x-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Camera Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {cameras.map((camera) => (
          <div
            key={camera.id}
            onClick={() => setSelectedCamera(camera.id)}
            className={`bg-white rounded-xl shadow-lg p-4 cursor-pointer transition-all duration-200 hover:shadow-xl border-2 ${
              selectedCamera === camera.id ? 'border-blue-500 bg-blue-50' : 'border-transparent'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <Camera className={`w-4 h-4 ${
                  camera.status === 'online' ? 'text-green-600' : 
                  camera.status === 'offline' ? 'text-red-600' : 'text-amber-600'
                }`} />
                <h3 className="font-semibold text-gray-800">{camera.name}</h3>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs border ${getStatusColor(camera.status)}`}>
                {camera.status.toUpperCase()}
              </span>
            </div>
            
            <div className="flex items-center space-x-2 text-sm text-gray-600 mb-3">
              <MapPin className="w-3 h-3" />
              <span>{camera.location}</span>
            </div>
            
            {/* Capacity Bar */}
            <div className="mb-3">
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>Capacity</span>
                <span>{camera.personCount}/{camera.capacity}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-300 ${getCapacityColor(getCapacityPercentage(camera))}`}
                  style={{ width: `${getCapacityPercentage(camera)}%` }}
                ></div>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-blue-600" />
                <span className="text-lg font-bold text-blue-600">{camera.personCount}</span>
                <span className="text-sm text-gray-600">people</span>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs border ${getAlertLevelColor(camera.alertLevel)}`}>
                {camera.alertLevel.toUpperCase()}
              </span>
            </div>
            
            <div className="flex items-center space-x-1 text-xs text-gray-500 mt-2">
              <Clock className="w-3 h-3" />
              <span>Updated: {camera.lastUpdate}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Selected Camera Detail View */}
      {selectedCameraData && (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Camera Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h3 className="text-2xl font-bold">{selectedCameraData.name}</h3>
                <p className="text-blue-100">{selectedCameraData.location}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(selectedCameraData.status).replace('text-', 'text-white ').replace('bg-', 'bg-opacity-20 ')} border border-white border-opacity-30`}>
                  {selectedCameraData.status.toUpperCase()}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm ${getAlertLevelColor(selectedCameraData.alertLevel).replace('text-', 'text-white ').replace('bg-', 'bg-opacity-20 ')} border border-white border-opacity-30`}>
                  {selectedCameraData.alertLevel.toUpperCase()} ALERT
                </span>
              </div>
            </div>
          </div>

          <div className="p-6">
            {/* Live Camera Feed */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-semibold text-gray-800">Live Feed</h4>
                <div className="flex space-x-2">
                  <button
                    onClick={toggleFullscreen}
                    className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                    title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
                  >
                    {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div 
                ref={videoRef}
                className="relative bg-gray-900 rounded-lg overflow-hidden mb-4" 
                style={{ height: '400px' }}
              >
                <img 
                  src={selectedCameraData.liveFeedUrl} 
                  alt={`Live feed from ${selectedCameraData.name}`}
                  className="w-full h-full object-cover"
                />
                
                {/* Detection boxes */}
                {selectedCameraData.detectedPersons.map((person) => (
                  <div
                    key={person.id}
                    className={`absolute border-2 ${getPersonTypeColor(person.type)} bg-opacity-20`}
                    style={{
                      left: `${person.boundingBox.x}px`,
                      top: `${person.boundingBox.y}px`,
                      width: `${person.boundingBox.width}px`,
                      height: `${person.boundingBox.height}px`,
                    }}
                  >
                    <div className={`absolute -top-6 left-0 text-xs px-2 py-1 rounded ${getPersonTypeTextColor(person.type)}`}>
                      {person.type} ({Math.round(person.confidence * 100)}%)
                    </div>
                  </div>
                ))}
                
                {/* Overlay info */}
                <div className="absolute top-4 left-4 bg-black bg-opacity-70 text-white px-3 py-2 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium">LIVE</span>
                  </div>
                </div>
                
                <div className="absolute top-4 right-4 bg-black bg-opacity-70 text-white px-3 py-2 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4" />
                    <span className="text-lg font-bold">{selectedCameraData.personCount}</span>
                    <span className="text-sm text-gray-300">/ {selectedCameraData.capacity}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Analytics Overview */}
            {showAnalytics && (
              <div className="mb-6 bg-gray-50 rounded-lg p-4">
                <h4 className="text-lg font-semibold text-gray-800 mb-4">Analytics Overview</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                    <div className="text-2xl font-bold text-green-600">
                      {selectedCameraData.detectedPersons.filter(p => p.type === 'person').length}
                    </div>
                    <div className="text-sm text-gray-600">Adults</div>
                    <div className="text-xs text-gray-500 mt-1">Avg. Age: 34</div>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                    <div className="text-2xl font-bold text-blue-600">
                      {selectedCameraData.detectedPersons.filter(p => p.type === 'child').length}
                    </div>
                    <div className="text-sm text-gray-600">Children</div>
                    <div className="text-xs text-gray-500 mt-1">Avg. Age: 9</div>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                    <div className="text-2xl font-bold text-purple-600">
                      {selectedCameraData.detectedPersons.filter(p => p.type === 'elderly').length}
                    </div>
                    <div className="text-sm text-gray-600">Elderly</div>
                    <div className="text-xs text-gray-500 mt-1">Avg. Age: 71</div>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                    <div className="text-2xl font-bold text-orange-600">
                      {selectedCameraData.detectedPersons.filter(p => p.type === 'disabled').length}
                    </div>
                    <div className="text-sm text-gray-600">Disabled</div>
                    <div className="text-xs text-gray-500 mt-1">Special Assistance</div>
                  </div>
                </div>
              </div>
            )}

            {/* Detected Persons Gallery */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-semibold text-gray-800">
                  Detected Persons ({filteredPersons.length})
                </h4>
                <div className="text-sm text-gray-500">
                  Showing {filteredPersons.length} of {selectedCameraData.detectedPersons.length}
                </div>
              </div>

              {filteredPersons.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Eye className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                  <p>No persons found matching your criteria</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {filteredPersons.map((person) => (
                    <div key={person.id} className="relative group bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-200">
                      <div className="relative">
                        <img 
                          src={person.imageUrl} 
                          alt={`Detected ${person.type}`}
                          className="w-full h-24 object-cover cursor-pointer"
                          onClick={() => handleImageClick(person.imageUrl)}
                        />
                        <div className="absolute top-1 left-1">
                          <span className={`text-xs px-1 rounded ${getPersonTypeTextColor(person.type)}`}>
                            {person.type}
                          </span>
                        </div>
                        <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          <button
                            onClick={() => downloadImage(person.imageUrl, person.id)}
                            className="bg-blue-600 text-white p-1 rounded hover:bg-blue-700 transition-colors"
                            title="Download image"
                          >
                            <Download className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                      <div className="p-2">
                        <div className="flex justify-between items-start mb-1">
                          <span className="text-xs font-mono text-gray-500 bg-gray-100 px-1 rounded">
                            {person.trackingId}
                          </span>
                          <span className="text-xs text-gray-500">
                            {Math.round(person.confidence * 100)}%
                          </span>
                        </div>
                        <div className="text-xs text-gray-500">
                          {person.age && `${person.age}y • `}{person.gender}
                        </div>
                        <div className="text-xs text-gray-400 mt-1">
                          {new Date(person.timestamp).toLocaleTimeString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm bg-gray-50 rounded-lg p-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span>Adults</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span>Children</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <span>Elderly</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                <span>Disabled</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Image Modal */}
      {showImageModal && selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl max-h-full overflow-auto">
            <div className="p-4 border-b flex justify-between items-center">
              <h3 className="text-lg font-semibold">Detected Person - High Resolution</h3>
              <button
                onClick={() => setShowImageModal(false)}
                className="text-gray-500 hover:text-gray-700 p-1 rounded hover:bg-gray-100"
              >
                ✕
              </button>
            </div>
            <div className="p-4">
              <img 
                src={selectedImage} 
                alt="Detected person" 
                className="max-w-full h-auto rounded-lg shadow-lg"
              />
            </div>
            <div className="p-4 border-t flex justify-end space-x-2">
              <button
                onClick={() => downloadImage(selectedImage, 'enlarged')}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download</span>
              </button>
              <button
                onClick={() => setShowImageModal(false)}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}