import React, { useState, useEffect } from 'react';
import { Users, MessageSquare, Activity, Clock, UserPlus, Bell, Video, Share2, Eye, Edit3, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRAIDStore } from '../store/raidStore';

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'analyst' | 'viewer';
  avatar: string;
  status: 'online' | 'away' | 'offline';
  lastActive: Date;
  department: string;
  permissions: string[];
}

interface CollaborationSession {
  id: string;
  itemId: string;
  participants: TeamMember[];
  startTime: Date;
  type: 'review' | 'editing' | 'discussion';
  status: 'active' | 'completed';
}

interface Comment {
  id: string;
  itemId: string;
  author: TeamMember;
  content: string;
  timestamp: Date;
  mentions: string[];
  resolved: boolean;
  replies: Comment[];
}

interface Activity {
  id: string;
  type: 'comment' | 'edit' | 'status_change' | 'assignment';
  actor: TeamMember;
  target: string;
  description: string;
  timestamp: Date;
  metadata: any;
}

const TeamCollaboration: React.FC = () => {
  const { items } = useRAIDStore();
  const [activeTab, setActiveTab] = useState<'team' | 'sessions' | 'activity' | 'comments'>('team');
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    {
      id: '1',
      name: 'Sarah Johnson',
      email: 'sarah.j@company.com',
      role: 'admin',
      avatar: '👩‍💼',
      status: 'online',
      lastActive: new Date(),
      department: 'Risk Management',
      permissions: ['create', 'edit', 'delete', 'approve']
    },
    {
      id: '2',
      name: 'Michael Chen',
      email: 'michael.c@company.com',
      role: 'manager',
      avatar: '👨‍💻',
      status: 'online',
      lastActive: new Date(),
      department: 'IT Operations',
      permissions: ['create', 'edit', 'approve']
    },
    {
      id: '3',
      name: 'Emily Davis',
      email: 'emily.d@company.com',
      role: 'analyst',
      avatar: '👩‍🔬',
      status: 'away',
      lastActive: new Date(Date.now() - 900000),
      department: 'Business Analysis',
      permissions: ['create', 'edit']
    },
    {
      id: '4',
      name: 'James Wilson',
      email: 'james.w@company.com',
      role: 'viewer',
      avatar: '👨‍💼',
      status: 'offline',
      lastActive: new Date(Date.now() - 3600000),
      department: 'Finance',
      permissions: ['view']
    }
  ]);

  const [sessions, setSessions] = useState<CollaborationSession[]>([
    {
      id: '1',
      itemId: items[0]?.id || '1',
      participants: [teamMembers[0], teamMembers[1]],
      startTime: new Date(Date.now() - 1800000),
      type: 'review',
      status: 'active'
    }
  ]);

  const [activities, setActivities] = useState<Activity[]>([
    {
      id: '1',
      type: 'edit',
      actor: teamMembers[0],
      target: 'Database Migration Risk',
      description: 'Updated impact assessment score',
      timestamp: new Date(Date.now() - 300000),
      metadata: { field: 'impact', oldValue: 3, newValue: 4 }
    },
    {
      id: '2',
      type: 'comment',
      actor: teamMembers[1],
      target: 'API Integration Issue',
      description: 'Added a comment about timeline concerns',
      timestamp: new Date(Date.now() - 600000),
      metadata: { commentId: 'c1' }
    },
    {
      id: '3',
      type: 'status_change',
      actor: teamMembers[2],
      target: 'Security Audit Dependency',
      description: 'Changed status from Open to In Progress',
      timestamp: new Date(Date.now() - 900000),
      metadata: { oldStatus: 'Open', newStatus: 'In Progress' }
    }
  ]);

  const [comments, setComments] = useState<Comment[]>([
    {
      id: 'c1',
      itemId: items[0]?.id || '1',
      author: teamMembers[1],
      content: 'We need to reassess the timeline for this risk. The migration complexity has increased.',
      timestamp: new Date(Date.now() - 600000),
      mentions: ['@sarah.j'],
      resolved: false,
      replies: []
    }
  ]);

  const [showInviteModal, setShowInviteModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [newComment, setNewComment] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'away': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-red-600';
      case 'manager': return 'bg-blue-600';
      case 'analyst': return 'bg-purple-600';
      case 'viewer': return 'bg-gray-600';
      default: return 'bg-gray-600';
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const startCollaborationSession = (type: 'review' | 'editing' | 'discussion') => {
    const newSession: CollaborationSession = {
      id: Date.now().toString(),
      itemId: items[0]?.id || '1',
      participants: [teamMembers[0]],
      startTime: new Date(),
      type,
      status: 'active'
    };
    setSessions([...sessions, newSession]);
  };

  const addComment = () => {
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: Date.now().toString(),
      itemId: items[0]?.id || '1',
      author: teamMembers[0],
      content: newComment,
      timestamp: new Date(),
      mentions: [],
      resolved: false,
      replies: []
    };

    setComments([comment, ...comments]);
    setNewComment('');

    // Add to activities
    const activity: Activity = {
      id: Date.now().toString(),
      type: 'comment',
      actor: teamMembers[0],
      target: items[0]?.title || 'Item',
      description: 'Added a new comment',
      timestamp: new Date(),
      metadata: { commentId: comment.id }
    };
    setActivities([activity, ...activities]);
  };

  return (
    <div className="min-h-screen bg-[#212121] text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Team Collaboration</h1>
            <p className="text-gray-400">Real-time collaboration and team management</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => startCollaborationSession('review')}
              className="flex items-center gap-2 px-4 py-2 bg-[#ef9248] text-black rounded-lg hover:bg-[#ff9f50] transition-colors"
            >
              <Video className="w-4 h-4" />
              Start Review Session
            </button>
            <button
              onClick={() => setShowInviteModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-[#2a2a2a] text-white rounded-lg hover:bg-[#333333] transition-colors border border-gray-700"
            >
              <UserPlus className="w-4 h-4" />
              Invite Member
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-[#2a2a2a] p-1 rounded-lg">
          {(['team', 'sessions', 'activity', 'comments'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 px-4 py-2 rounded-md transition-all ${
                activeTab === tab
                  ? 'bg-[#ef9248] text-black'
                  : 'text-gray-400 hover:text-white hover:bg-[#333333]'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'team' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {teamMembers.map((member) => (
                <div
                  key={member.id}
                  className="bg-[#2a2a2a] rounded-lg p-6 border border-gray-700 hover:border-[#ef9248] transition-colors cursor-pointer"
                  onClick={() => setSelectedMember(member)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="text-3xl">{member.avatar}</div>
                        <div className={`absolute bottom-0 right-0 w-3 h-3 ${getStatusColor(member.status)} rounded-full border-2 border-[#2a2a2a]`} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">{member.name}</h3>
                        <p className="text-xs text-gray-400">{member.department}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full text-white ${getRoleColor(member.role)}`}>
                      {member.role}
                    </span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-gray-400">
                      <MessageSquare className="w-4 h-4" />
                      <span>{member.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <Clock className="w-4 h-4" />
                      <span>Active {formatTime(member.lastActive)}</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-3">
                      {member.permissions.map((perm) => (
                        <span key={perm} className="px-2 py-1 bg-[#333333] text-xs rounded text-gray-300">
                          {perm}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'sessions' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              {sessions.length === 0 ? (
                <div className="bg-[#2a2a2a] rounded-lg p-12 text-center border border-gray-700">
                  <Users className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400">No active collaboration sessions</p>
                  <div className="flex gap-3 justify-center mt-6">
                    <button
                      onClick={() => startCollaborationSession('review')}
                      className="px-4 py-2 bg-[#ef9248] text-black rounded-lg hover:bg-[#ff9f50]"
                    >
                      Start Review
                    </button>
                    <button
                      onClick={() => startCollaborationSession('editing')}
                      className="px-4 py-2 bg-[#333333] text-white rounded-lg hover:bg-[#404040]"
                    >
                      Start Editing
                    </button>
                  </div>
                </div>
              ) : (
                sessions.map((session) => (
                  <div key={session.id} className="bg-[#2a2a2a] rounded-lg p-6 border border-gray-700">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            session.status === 'active' ? 'bg-green-600' : 'bg-gray-600'
                          } text-white`}>
                            {session.status}
                          </span>
                          <span className="text-sm text-gray-400">
                            {session.type.charAt(0).toUpperCase() + session.type.slice(1)} Session
                          </span>
                        </div>
                        <p className="text-gray-400 text-sm">
                          Started {formatTime(session.startTime)}
                        </p>
                      </div>
                      <button className="text-[#ef9248] hover:text-[#ff9f50]">
                        <Share2 className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="flex -space-x-2">
                      {session.participants.map((participant) => (
                        <div
                          key={participant.id}
                          className="relative"
                          title={participant.name}
                        >
                          <div className="text-2xl bg-[#333333] rounded-full p-2 border-2 border-[#2a2a2a]">
                            {participant.avatar}
                          </div>
                          <div className={`absolute bottom-0 right-0 w-2 h-2 ${
                            getStatusColor(participant.status)
                          } rounded-full border border-[#2a2a2a]`} />
                        </div>
                      ))}
                      <button className="w-10 h-10 bg-[#333333] rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#404040] ml-2">
                        <UserPlus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </motion.div>
          )}

          {activeTab === 'activity' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-[#2a2a2a] rounded-lg border border-gray-700"
            >
              <div className="p-4 border-b border-gray-700">
                <h3 className="font-semibold text-white">Recent Activity</h3>
              </div>
              <div className="divide-y divide-gray-700">
                {activities.map((activity) => (
                  <div key={activity.id} className="p-4 hover:bg-[#333333] transition-colors">
                    <div className="flex items-start gap-3">
                      <div className="text-2xl">{activity.actor.avatar}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-white">{activity.actor.name}</span>
                          <span className="text-gray-400 text-sm">{activity.description}</span>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-gray-500">
                          <span>{activity.target}</span>
                          <span>•</span>
                          <span>{formatTime(activity.timestamp)}</span>
                        </div>
                        {activity.type === 'status_change' && activity.metadata && (
                          <div className="mt-2 flex items-center gap-2">
                            <span className="px-2 py-1 bg-gray-700 text-xs rounded text-gray-300">
                              {activity.metadata.oldStatus}
                            </span>
                            <span className="text-gray-500">→</span>
                            <span className="px-2 py-1 bg-[#ef9248] text-xs rounded text-black">
                              {activity.metadata.newStatus}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'comments' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              {/* New Comment Form */}
              <div className="bg-[#2a2a2a] rounded-lg p-4 border border-gray-700">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Add a comment... Use @ to mention team members"
                  className="w-full bg-[#333333] text-white rounded-lg p-3 border border-gray-600 focus:border-[#ef9248] focus:outline-none resize-none"
                  rows={3}
                />
                <div className="flex justify-between items-center mt-3">
                  <div className="flex gap-2">
                    <button className="text-gray-400 hover:text-white">
                      <MessageSquare className="w-5 h-5" />
                    </button>
                    <button className="text-gray-400 hover:text-white">
                      <Bell className="w-5 h-5" />
                    </button>
                  </div>
                  <button
                    onClick={addComment}
                    className="px-4 py-2 bg-[#ef9248] text-black rounded-lg hover:bg-[#ff9f50] transition-colors"
                  >
                    Post Comment
                  </button>
                </div>
              </div>

              {/* Comments List */}
              <div className="space-y-4">
                {comments.map((comment) => (
                  <div key={comment.id} className="bg-[#2a2a2a] rounded-lg p-4 border border-gray-700">
                    <div className="flex items-start gap-3">
                      <div className="text-2xl">{comment.author.avatar}</div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-white">{comment.author.name}</span>
                            <span className="text-xs text-gray-500">{formatTime(comment.timestamp)}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            {!comment.resolved ? (
                              <button className="text-gray-400 hover:text-green-500">
                                <CheckCircle className="w-4 h-4" />
                              </button>
                            ) : (
                              <span className="text-green-500 text-xs">Resolved</span>
                            )}
                            <button className="text-gray-400 hover:text-white">
                              <Edit3 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <p className="text-gray-300">{comment.content}</p>
                        {comment.mentions.length > 0 && (
                          <div className="flex gap-2 mt-2">
                            {comment.mentions.map((mention) => (
                              <span key={mention} className="text-[#ef9248] text-sm">
                                {mention}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Member Detail Modal */}
        {selectedMember && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedMember(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-[#2a2a2a] rounded-lg p-6 max-w-md w-full border border-gray-700"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="text-5xl">{selectedMember.avatar}</div>
                <div>
                  <h2 className="text-xl font-bold text-white">{selectedMember.name}</h2>
                  <p className="text-gray-400">{selectedMember.department}</p>
                  <span className={`inline-block mt-2 px-2 py-1 text-xs rounded-full text-white ${getRoleColor(selectedMember.role)}`}>
                    {selectedMember.role}
                  </span>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-gray-400 mb-2">Contact Information</h3>
                  <p className="text-white">{selectedMember.email}</p>
                </div>
                
                <div>
                  <h3 className="text-sm font-semibold text-gray-400 mb-2">Permissions</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedMember.permissions.map((perm) => (
                      <span key={perm} className="px-3 py-1 bg-[#333333] text-sm rounded text-gray-300">
                        {perm}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-sm font-semibold text-gray-400 mb-2">Status</h3>
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 ${getStatusColor(selectedMember.status)} rounded-full`} />
                    <span className="text-white capitalize">{selectedMember.status}</span>
                    <span className="text-gray-500 text-sm">• Active {formatTime(selectedMember.lastActive)}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3 mt-6">
                <button className="flex-1 px-4 py-2 bg-[#ef9248] text-black rounded-lg hover:bg-[#ff9f50] transition-colors">
                  Send Message
                </button>
                <button
                  onClick={() => setSelectedMember(null)}
                  className="flex-1 px-4 py-2 bg-[#333333] text-white rounded-lg hover:bg-[#404040] transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeamCollaboration;