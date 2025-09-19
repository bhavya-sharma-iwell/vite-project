"use client"

import * as React from "react"
import {
  BookOpen,
  Bot,
  Command,
  Frame,
  LifeBuoy,
  Map,
  PieChart,
  Send,
  Settings2,
  SquareTerminal,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavProjects } from "@/components/nav-projects"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
  SidebarGroup,
  SidebarGroupContent
} from "@/components/ui/sidebar"
import { FileLineChart, Home, UserRound, ClipboardList,ExternalLink } from "lucide-react"
import { Link } from "react-router-dom"


const data = {
  navMain: [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: Home,
  },
  {
    title: "Leads",
    url: "/leads",
    icon: FileLineChart,
  },
  {
    title: "Clients",
    url: "/clients",
    icon: UserRound,
  },
  {
    title: "Tasks",
    url: "/tasks",
    icon: ClipboardList,
  },
],
navSecondary:[],
projects:[],
  // navSecondary: [
  //   {
  //     title: "Support",
  //     url: "#",
  //     icon: LifeBuoy,
  //   },
  //   {
  //     title: "Feedback",
  //     url: "#",
  //     icon: Send,
  //   },
  // ],
  // projects: [
  //   {
  //     name: "Design Engineering",
  //     url: "#",
  //     icon: Frame,
  //   },
  //   {
  //     name: "Sales & Marketing",
  //     url: "#",
  //     icon: PieChart,
  //   },
  //   {
  //     name: "Travel",
  //     url: "#",
  //     icon: Map,
  //   },
  // ],
}

// export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
//   const {open} = useSidebar()
//   return (
//     <Sidebar collapsible = 'icon' variant="inset" {...props}>
//       <SidebarHeader>
//         <SidebarMenu>
//           <SidebarMenuItem>
//             <SidebarMenuButton size="lg" asChild>
//               <a className="logo-investwell flex items-center gap-2">
//             <img
//                 src={`https://preprod-ftp.investwell.io/cloud_investwell_images/logo/Small/newSmallLogo.svg?v=1756875198696`}
//               className="logoImg w-8 h-8 rounded-full"
//             />
//             <span className="text-lg font-medium text-900">Investwell</span>
//           </a>
//             </SidebarMenuButton>
//           </SidebarMenuItem>
//         </SidebarMenu>
//       </SidebarHeader>
//       <SidebarContent>
//         <NavMain items={data.navMain} />
//       </SidebarContent>
//       <SidebarFooter>
//         <div onClick={() => window.open(`${window.location.origin}/app/#/broker/dashboard`,'_blank')} className="flex items-center justify-between p-4 cursor-pointer">
//       {/* <Avatar src="/user-avatar.jpg" alt="User Profile" /> */}
//       {/* <Button variant="ghost">Logout</Button> */}
//       {/* {open &&<span> Switch to Mint </span>} */}
// <ExternalLink/>

//     </div>
//       </SidebarFooter>
//     </Sidebar>
//   )
// }


// import { FileLineChart, Home, UserRound, ClipboardList,ExternalLink } from "lucide-react"
// import {
//   Sidebar,SidebarHeader,
//   SidebarContent,
//   SidebarGroup,
//   SidebarGroupContent,
//   SidebarGroupLabel,SidebarFooter,
//   SidebarMenu,
//   SidebarMenuButton,
//   SidebarMenuItem,
// } from "@/components/ui/sidebar"
// import React, { Fragment, useEffect, useState } from 'react';
// import { Link } from 'react-router-dom';
// import { useSidebar } from "@/components/ui/sidebar"


// Menu items.
const items = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: Home,
  },
  {
    title: "Leads",
    url: "/leads",
    icon: FileLineChart,
  },
  {
    title: "Clients",
    url: "/clients",
    icon: UserRound,
  },
  {
    title: "Tasks",
    url: "/tasks",
    icon: ClipboardList,
  },
]

export function AppSidebar(props = {}) {
  const {
    state,
    open,
    setOpen,
    openMobile,
    setOpenMobile,
    isMobile,
    toggleSidebar,
  } = useSidebar()

  return (
    <Sidebar collapsible = 'icon' variant="inset" >
      <SidebarHeader>
        <h1 className="logo-main">
          <a className="logo-investwell flex items-center gap-2">
            <img
                src={`https://preprod-ftp.investwell.io/cloud_investwell_images/logo/Small/newSmallLogo.svg?v=1756875198696`}
              className="logoImg w-8 h-8 rounded-full"
            />
            <span className="text-lg font-medium text-900">Investwell</span>
          </a>
        </h1>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          {/* <SidebarGroupLabel>Application</SidebarGroupLabel> */}
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                  <Link to={item.url}>  <item.icon />
                  <span>{item.title}</span></Link>

                   
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
      <div onClick={() => window.open(`${window.location.origin}/app/#/broker/dashboard`,'_blank')} className="flex items-center justify-between p-4 cursor-pointer">
      {open &&<span> Switch to Mint </span>}
<ExternalLink/>

    </div>
      </SidebarFooter>
       
     
    </Sidebar>
  )
}