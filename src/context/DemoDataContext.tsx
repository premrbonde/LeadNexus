"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { demoConversations, DemoConversation, Message, TimelineEvent } from "../data/conversations";
import { demoUsers, User } from "../data/users";
import { demoIntegrations, IntegrationItem } from "../data/integrations";
import { demoActivities, WorkspaceActivity } from "../data/activities";
import { demoNotifications, SystemNotification } from "../data/notifications";
import { demoWorkflows, AutomationWorkflow } from "../data/automations";

interface DemoDataContextType {
  conversations: DemoConversation[];
  users: User[];
  integrations: IntegrationItem[];
  activities: WorkspaceActivity[];
  notifications: SystemNotification[];
  workflows: AutomationWorkflow[];
  currentUser: User;
  updateLeadStatus: (id: string, status: 'new' | 'qualified' | 'proposal' | 'won' | 'lost') => void;
  updateLeadPriority: (id: string, priority: 'low' | 'medium' | 'high') => void;
  addNote: (id: string, note: string) => void;
  assignOwner: (conversationId: string, userId: string) => void;
  toggleIntegration: (id: string) => void;
  addWorkflow: (workflow: AutomationWorkflow) => void;
  toggleWorkflowActive: (id: string) => void;
  addMessage: (conversationId: string, text: string, sender: 'customer' | 'agent' | 'system') => void;
  markNotificationsAsRead: () => void;
}

const DemoDataContext = createContext<DemoDataContextType | undefined>(undefined);

export const DemoDataProvider = ({ children }: { children: ReactNode }) => {
  const [conversations, setConversations] = useState<DemoConversation[]>(demoConversations);
  const [integrations, setIntegrations] = useState<IntegrationItem[]>(demoIntegrations);
  const [activities, setActivities] = useState<WorkspaceActivity[]>(demoActivities);
  const [notifications, setNotifications] = useState<SystemNotification[]>(demoNotifications);
  const [workflows, setWorkflows] = useState<AutomationWorkflow[]>(demoWorkflows);
  const [currentUser] = useState<User>(demoUsers[0]); // Rohit Sharma

  const updateLeadStatus = (id: string, status: 'new' | 'qualified' | 'proposal' | 'won' | 'lost') => {
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          const newEvent: TimelineEvent = {
            id: `t_evt_${Date.now()}`,
            action: "Stage Updated",
            timestamp: new Date(),
            details: `Moved to ${status.toUpperCase()} stage`
          };
          return {
            ...c,
            status,
            timeline: [newEvent, ...c.timeline]
          };
        }
        return c;
      })
    );

    // Append to live feed activities
    const target = conversations.find(c => c.id === id);
    if (target) {
      const newAct: WorkspaceActivity = {
        id: `act_${Date.now()}`,
        type: target.channel,
        title: "Lead Stage Updated",
        description: `Lead ${target.customerName} moved to '${status}' stage`,
        timeAgo: "Just now",
        timestamp: new Date()
      };
      setActivities(prev => [newAct, ...prev]);
    }
  };

  const updateLeadPriority = (id: string, priority: 'low' | 'medium' | 'high') => {
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          const newEvent: TimelineEvent = {
            id: `t_evt_${Date.now()}`,
            action: "Priority Changed",
            timestamp: new Date(),
            details: `Priority updated to ${priority.toUpperCase()}`
          };
          return {
            ...c,
            priority,
            timeline: [newEvent, ...c.timeline]
          };
        }
        return c;
      })
    );
  };

  const addNote = (id: string, note: string) => {
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          const newEvent: TimelineEvent = {
            id: `t_evt_${Date.now()}`,
            action: "Note Added",
            timestamp: new Date(),
            details: `Internal comment logged`
          };
          return {
            ...c,
            notes: [...c.notes, note],
            timeline: [newEvent, ...c.timeline]
          };
        }
        return c;
      })
    );
  };

  const assignOwner = (conversationId: string, userId: string) => {
    const user = demoUsers.find((u) => u.id === userId) || null;
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === conversationId) {
          const newEvent: TimelineEvent = {
            id: `t_evt_${Date.now()}`,
            action: "Owner Assigned",
            timestamp: new Date(),
            details: user ? `Assigned to ${user.name}` : "Unassigned"
          };
          return {
            ...c,
            owner: user,
            timeline: [newEvent, ...c.timeline]
          };
        }
        return c;
      })
    );
  };

  const toggleIntegration = (id: string) => {
    setIntegrations((prev) =>
      prev.map((i) => {
        if (i.id === id) {
          const nextState = !i.connected;
          // Add system notification about connection
          const newNotif: SystemNotification = {
            id: `not_${Date.now()}`,
            title: nextState ? "Integration Enabled" : "Integration Disabled",
            message: `${i.name} has been ${nextState ? "connected" : "disconnected"} from LeadNexus.`,
            isRead: false,
            timeAgo: "Just now",
            createdAt: new Date()
          };
          setNotifications(prevNotifs => [newNotif, ...prevNotifs]);
          return { ...i, connected: nextState };
        }
        return i;
      })
    );
  };

  const addWorkflow = (workflow: AutomationWorkflow) => {
    setWorkflows((prev) => [workflow, ...prev]);
    // Add system notification
    const newNotif: SystemNotification = {
      id: `not_${Date.now()}`,
      title: "Automation Configured",
      message: `Workflow '${workflow.name}' was created successfully.`,
      isRead: false,
      timeAgo: "Just now",
      createdAt: new Date()
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const toggleWorkflowActive = (id: string) => {
    setWorkflows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isActive: !w.isActive } : w))
    );
  };

  const addMessage = (conversationId: string, text: string, sender: 'customer' | 'agent' | 'system') => {
    const newMsg: Message = {
      id: `msg_${Date.now()}`,
      sender,
      text,
      timestamp: new Date()
    };

    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === conversationId) {
          // If the message is from customer, reset/trigger AI summary simulation
          let updatedSummary = c.aiSummary;
          if (sender === "customer") {
            updatedSummary = `AI updated summary: customer sent a message "${text.substring(0, 30)}...". Action is pending on support agents.`;
          }
          return {
            ...c,
            messages: [...c.messages, newMsg],
            aiSummary: updatedSummary,
            createdAt: new Date() // Bring conversation to top
          };
        }
        return c;
      })
    );

    // Update Live feed for manual chats
    if (sender === "agent") {
      const target = conversations.find(c => c.id === conversationId);
      if (target) {
        const newAct: WorkspaceActivity = {
          id: `act_${Date.now()}`,
          type: target.channel,
          title: "Message Sent",
          description: `Replied to ${target.customerName} on ${target.channel}`,
          timeAgo: "Just now",
          timestamp: new Date()
        };
        setActivities(prev => [newAct, ...prev]);
      }
    }
  };

  const markNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  return (
    <DemoDataContext.Provider
      value={{
        conversations,
        users: demoUsers,
        integrations,
        activities,
        notifications,
        workflows,
        currentUser,
        updateLeadStatus,
        updateLeadPriority,
        addNote,
        assignOwner,
        toggleIntegration,
        addWorkflow,
        toggleWorkflowActive,
        addMessage,
        markNotificationsAsRead
      }}
    >
      {children}
    </DemoDataContext.Provider>
  );
};

export const useDemoData = () => {
  const context = useContext(DemoDataContext);
  if (!context) {
    throw new Error("useDemoData must be used within a DemoDataProvider");
  }
  return context;
};
