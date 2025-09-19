// // import React, { useState} from "react";
// // import { Button } from "@/components/ui/button";
// // import { ClipboardList, Plus } from "lucide-react";
// // import CreateTaskForm from "./createTaskForm"; // Adjust the import path as needed

// // const Tasks: React.FC = () => {
// //   const [showCreateForm, setShowCreateForm] = useState<boolean>(false);

// //   return (
// //     <div className="flex-1 flex flex-col justify-end p-4 pb-16">
// //       {showCreateForm ? (
// //         <CreateTaskForm />
// //       ) : (
// //         <div className="flex flex-col items-center text-center max-w-sm mx-auto">
// //           <div className="p-3 mb-4 bg-gray-100 rounded-lg dark:bg-gray-800">
// //             <ClipboardList className="w-8 h-8 text-gray-600 dark:text-gray-400" />
// //           </div>
// //           <h2 className="text-2xl font-semibold mb-2">Manage  Tasks Here</h2>
// //           <p className="text-gray-500 dark:text-gray-400 mb-6">
// //             Create, assign and complete your tasks efficiently
// //           </p>
// //           <Button
// //             className="flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
// //             onClick={() => setShowCreateForm(true)}
// //           >
// //             <Plus className="w-5 h-5" />
// //             <span>Create Task</span>
// //           </Button>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default Tasks;


// import React, { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { ClipboardList, Plus, Users, Landmark } from "lucide-react";
// import CreateTaskForm from "./createTaskForm";

// // Reusable EmptyStateScreen component (no change needed here)
// const EmptyStateScreen = ({ title, description, icon: Icon, onButtonClick, buttonText }) => (
//   <div className="flex flex-col items-center text-center max-w-sm mx-auto">
//     <div className="p-3 mb-4 bg-gray-100 rounded-lg dark:bg-gray-800">
//       <Icon className="w-8 h-8 text-gray-600 dark:text-gray-400" />
//     </div>
//     <h2 className="text-2xl font-semibold mb-2">{title}</h2>
//     <p className="text-gray-500 dark:text-gray-400 mb-6">
//       {description}
//     </p>
//     {onButtonClick && (
//       <Button
//         className="flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
//         onClick={onButtonClick}
//       >
//         <Plus className="w-5 h-5" />
//         <span>{buttonText}</span>
//       </Button>
//     )}
//   </div>
// );

// const Tasks: React.FC = () => {
//   const [activeTab, setActiveTab] = useState<string>("myTasks");
//   const [showCreateForm, setShowCreateForm] = useState<boolean>(false);

//   const renderContent = () => {
//     // ... (logic remains the same as previous response)
//     if (showCreateForm) {
//       return <CreateTaskForm />;
//     }

//     switch (activeTab) {
//       case "myTasks":
//         return (
//           <EmptyStateScreen
//             title="Manage Your Tasks Here"
//             description="Create, assign, and complete your tasks efficiently."
//             icon={ClipboardList}
//             onButtonClick={() => setShowCreateForm(true)}
//             buttonText="Create Task"
//           />
//         );
//       case "collaborations":
//         return (
//           <EmptyStateScreen
//             title="Manage Your Task Collaborations Here"
//             description="Create Tasks and stay updated on the leads you're collaborating on."
//             icon={Users}
//           />
//         );
//       case "teamTasks":
//         return (
//           <EmptyStateScreen
//             title="Manage Team Tasks Here"
//             description="Keep track of all tasks assigned to and within your team."
//             icon={Landmark}
//           />
//         );
//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="flex-1 flex flex-col p-4">
//       {/* Updated Tabs Container */}
//       <div className="flex items-center space-x-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg w-fit">
//         <button
//           className={`py-2 px-4 text-sm font-medium rounded-lg transition-colors duration-200 ${
//             activeTab === "myTasks"
//               ? "bg-white shadow-md text-gray-900 dark:bg-gray-700 dark:text-gray-50"
//               : "text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
//           }`}
//           onClick={() => {
//             setActiveTab("myTasks");
//             setShowCreateForm(false);
//           }}
//         >
//           My Tasks
//         </button>
//         <button
//           className={`py-2 px-4 text-sm font-medium rounded-lg transition-colors duration-200 ${
//             activeTab === "collaborations"
//               ? "bg-white shadow-md text-gray-900 dark:bg-gray-700 dark:text-gray-50"
//               : "text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
//           }`}
//           onClick={() => {
//             setActiveTab("collaborations");
//             setShowCreateForm(false);
//           }}
//         >
//           Collaborations
//         </button>
//         <button
//           className={`py-2 px-4 text-sm font-medium rounded-lg transition-colors duration-200 ${
//             activeTab === "teamTasks"
//               ? "bg-white shadow-md text-gray-900 dark:bg-gray-700 dark:text-gray-50"
//               : "text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
//           }`}
//           onClick={() => {
//             setActiveTab("teamTasks");
//             setShowCreateForm(false);
//           }}
//         >
//           Team Tasks
//         </button>
//       </div>

//       {/* Main Content Area */}
//       <div className="flex-1 flex flex-col justify-center items-center pb-16">
//         {renderContent()}
//       </div>
//     </div>
//   );
// };

// export default Tasks;


import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ClipboardList, Plus, Users, Landmark } from "lucide-react";
import CreateTaskForm from "./createTaskForm";
import ViewTask from "./viewTask";

// Reusable EmptyStateScreen component
interface EmptyStateScreenProps {
  title: string;
  description: string;
  icon: React.ElementType;
  onButtonClick?: () => void;
  buttonText?: string;
}

const EmptyStateScreen: React.FC<EmptyStateScreenProps> = ({
  title,
  description,
  icon: Icon,
  onButtonClick,
  buttonText,
}) => (
  <div className="flex flex-col items-center text-center max-w-sm mx-auto">
    <div className="p-3 mb-4 bg-gray-100 rounded-lg dark:bg-gray-800">
      <Icon className="w-8 h-8 text-gray-600 dark:text-gray-400" />
    </div>
    <h2 className="text-2xl font-semibold mb-2">{title}</h2>
    <p className="text-gray-500 dark:text-gray-400 mb-6">{description}</p>
    {onButtonClick && (
      <Button
        className="flex items-center justify-center gap-2 px-5 py-2.5 text-white font-medium rounded-lg shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
        onClick={onButtonClick}
      >
        <Plus className="w-5 h-5" />
        <span>{buttonText}</span>
      </Button>
    )}
  </div>
);

const Tasks: React.FC = () => {
  const [showCreateForm, setShowCreateForm] = useState<boolean>(false);

  return (
    <div>


        <div className="flex-1 flex w-full items-center">
          {showCreateForm ? (
            <CreateTaskForm />
          ) : (
                <div className="flex-1 flex flex-col p-4 justify-center items-center pb-16">
      <Tabs defaultValue="myTasks" className="w-full">
        <TabsList className="bg-gray-100 dark:bg-gray-800">
          <TabsTrigger value="myTasks">My Tasks</TabsTrigger>
          <TabsTrigger value="collaborations">Collaborations</TabsTrigger>
          <TabsTrigger value="teamTasks">Team Tasks</TabsTrigger>
        </TabsList>
            <div className="justify-start">
              <TabsContent value="myTasks">
                <EmptyStateScreen
                  title="Manage Your Tasks Here"
                  description="Create, assign, and complete your tasks efficiently."
                  icon={ClipboardList}
                  onButtonClick={() => setShowCreateForm(true)}
                  buttonText="Create Task"
                />
              </TabsContent>
              <TabsContent value="collaborations">
                <EmptyStateScreen
                  title="Manage Your Task Collaborations Here"
                  description="Create Tasks and stay updated on the leads you're collaborating on."
                  icon={Users}
                />
              </TabsContent>
              <TabsContent value="teamTasks">
                <EmptyStateScreen
                  title="Manage Team Tasks Here"
                  description="Keep track of all tasks assigned to and within your team."
                  icon={Landmark}
                />
              </TabsContent>
            </div>
            </Tabs>
            </div>
          )}
        </div>
        {/* <ViewTask /> */}
    </div>
  );
};

export default Tasks;