import React, { useState } from 'react';
import { Shield, Lock, Key, Users, Settings, CheckSquare, X, Plus, Edit2, Trash2, Eye, Save, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Permission {
  id: string;
  name: string;
  code: string;
  description: string;
  category: 'raid' | 'governance' | 'analytics' | 'integration' | 'team' | 'system';
  riskLevel: 'low' | 'medium' | 'high';
}

interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  userCount: number;
  isSystem: boolean;
  color: string;
  priority: number;
}

interface PermissionGroup {
  category: string;
  permissions: Permission[];
}

const PermissionManager: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'roles' | 'permissions' | 'matrix'>('roles');
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [isEditingRole, setIsEditingRole] = useState(false);
  const [showCreateRole, setShowCreateRole] = useState(false);

  const [permissions] = useState<Permission[]>([
    // RAID Permissions
    { id: 'p1', name: 'Create RAID Items', code: 'raid.create', description: 'Create new risks, assumptions, issues, and dependencies', category: 'raid', riskLevel: 'low' },
    { id: 'p2', name: 'Edit RAID Items', code: 'raid.edit', description: 'Modify existing RAID items', category: 'raid', riskLevel: 'medium' },
    { id: 'p3', name: 'Delete RAID Items', code: 'raid.delete', description: 'Remove RAID items from the system', category: 'raid', riskLevel: 'high' },
    { id: 'p4', name: 'View RAID Items', code: 'raid.view', description: 'View RAID items and details', category: 'raid', riskLevel: 'low' },
    { id: 'p5', name: 'Approve RAID Items', code: 'raid.approve', description: 'Approve or reject RAID item changes', category: 'raid', riskLevel: 'high' },
    
    // Governance Permissions
    { id: 'p6', name: 'Manage Governance Rules', code: 'governance.manage', description: 'Create and modify governance policies', category: 'governance', riskLevel: 'high' },
    { id: 'p7', name: 'View Governance Reports', code: 'governance.view', description: 'Access governance and compliance reports', category: 'governance', riskLevel: 'low' },
    { id: 'p8', name: 'Override Governance', code: 'governance.override', description: 'Bypass governance rules with justification', category: 'governance', riskLevel: 'high' },
    
    // Analytics Permissions
    { id: 'p9', name: 'View Analytics', code: 'analytics.view', description: 'Access analytics dashboards and reports', category: 'analytics', riskLevel: 'low' },
    { id: 'p10', name: 'Export Analytics', code: 'analytics.export', description: 'Export analytics data and reports', category: 'analytics', riskLevel: 'medium' },
    { id: 'p11', name: 'Configure Analytics', code: 'analytics.configure', description: 'Modify analytics settings and dashboards', category: 'analytics', riskLevel: 'medium' },
    
    // Integration Permissions
    { id: 'p12', name: 'Manage Integrations', code: 'integration.manage', description: 'Configure external system integrations', category: 'integration', riskLevel: 'high' },
    { id: 'p13', name: 'View Integration Status', code: 'integration.view', description: 'Monitor integration health and status', category: 'integration', riskLevel: 'low' },
    { id: 'p14', name: 'Execute Sync', code: 'integration.sync', description: 'Manually trigger data synchronization', category: 'integration', riskLevel: 'medium' },
    
    // Team Permissions
    { id: 'p15', name: 'Manage Team Members', code: 'team.manage', description: 'Add, remove, and modify team members', category: 'team', riskLevel: 'high' },
    { id: 'p16', name: 'View Team Activity', code: 'team.view', description: 'View team member activities and logs', category: 'team', riskLevel: 'low' },
    { id: 'p17', name: 'Assign Tasks', code: 'team.assign', description: 'Assign RAID items to team members', category: 'team', riskLevel: 'medium' },
    
    // System Permissions
    { id: 'p18', name: 'System Administration', code: 'system.admin', description: 'Full system administration access', category: 'system', riskLevel: 'high' },
    { id: 'p19', name: 'Audit Logs', code: 'system.audit', description: 'Access system audit logs', category: 'system', riskLevel: 'medium' },
    { id: 'p20', name: 'Backup & Restore', code: 'system.backup', description: 'Perform system backups and restores', category: 'system', riskLevel: 'high' }
  ]);

  const [roles, setRoles] = useState<Role[]>([
    {
      id: 'r1',
      name: 'Administrator',
      description: 'Full system access with all permissions',
      permissions: permissions.map(p => p.code),
      userCount: 2,
      isSystem: true,
      color: '#ef4444',
      priority: 1
    },
    {
      id: 'r2',
      name: 'Risk Manager',
      description: 'Manage RAID items and governance policies',
      permissions: ['raid.create', 'raid.edit', 'raid.view', 'raid.approve', 'governance.manage', 'governance.view', 'analytics.view', 'team.view', 'team.assign'],
      userCount: 5,
      isSystem: false,
      color: '#3b82f6',
      priority: 2
    },
    {
      id: 'r3',
      name: 'Analyst',
      description: 'Create and edit RAID items, view analytics',
      permissions: ['raid.create', 'raid.edit', 'raid.view', 'analytics.view', 'governance.view', 'team.view'],
      userCount: 12,
      isSystem: false,
      color: '#8b5cf6',
      priority: 3
    },
    {
      id: 'r4',
      name: 'Viewer',
      description: 'Read-only access to RAID items and reports',
      permissions: ['raid.view', 'analytics.view', 'governance.view', 'integration.view', 'team.view'],
      userCount: 25,
      isSystem: false,
      color: '#6b7280',
      priority: 4
    },
    {
      id: 'r5',
      name: 'Integration Manager',
      description: 'Manage external integrations and data sync',
      permissions: ['integration.manage', 'integration.view', 'integration.sync', 'raid.view', 'analytics.view'],
      userCount: 3,
      isSystem: false,
      color: '#10b981',
      priority: 5
    }
  ]);

  const [newRole, setNewRole] = useState<Partial<Role>>({
    name: '',
    description: '',
    permissions: [],
    color: '#ef9248'
  });

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case 'low': return 'text-green-500';
      case 'medium': return 'text-yellow-500';
      case 'high': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'raid': return '🎯';
      case 'governance': return '⚖️';
      case 'analytics': return '📊';
      case 'integration': return '🔗';
      case 'team': return '👥';
      case 'system': return '⚙️';
      default: return '📁';
    }
  };

  const groupPermissionsByCategory = (): PermissionGroup[] => {
    const grouped: { [key: string]: Permission[] } = {};
    permissions.forEach(perm => {
      if (!grouped[perm.category]) {
        grouped[perm.category] = [];
      }
      grouped[perm.category].push(perm);
    });
    return Object.entries(grouped).map(([category, perms]) => ({
      category,
      permissions: perms
    }));
  };

  const togglePermission = (roleId: string, permissionCode: string) => {
    setRoles(roles.map(role => {
      if (role.id === roleId) {
        const hasPermission = role.permissions.includes(permissionCode);
        return {
          ...role,
          permissions: hasPermission
            ? role.permissions.filter(p => p !== permissionCode)
            : [...role.permissions, permissionCode]
        };
      }
      return role;
    }));
  };

  const createRole = () => {
    if (!newRole.name || !newRole.description) return;

    const role: Role = {
      id: `r${Date.now()}`,
      name: newRole.name,
      description: newRole.description,
      permissions: newRole.permissions || [],
      userCount: 0,
      isSystem: false,
      color: newRole.color || '#ef9248',
      priority: roles.length + 1
    };

    setRoles([...roles, role]);
    setNewRole({ name: '', description: '', permissions: [], color: '#ef9248' });
    setShowCreateRole(false);
  };

  const deleteRole = (roleId: string) => {
    const role = roles.find(r => r.id === roleId);
    if (role?.isSystem) {
      alert('System roles cannot be deleted');
      return;
    }
    setRoles(roles.filter(r => r.id !== roleId));
  };

  return (
    <div className="min-h-screen bg-[#212121] text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Permission Management</h1>
            <p className="text-gray-400">Configure roles and permissions for your organization</p>
          </div>
          <button
            onClick={() => setShowCreateRole(true)}
            className="flex items-center gap-2 px-4 py-2 bg-[#ef9248] text-black rounded-lg hover:bg-[#ff9f50] transition-colors"
          >
            <Plus className="w-4 h-4" />
            Create Role
          </button>
        </div>

        {/* Security Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-[#2a2a2a] rounded-lg p-4 border border-gray-700">
            <div className="flex items-center gap-3 mb-2">
              <Shield className="w-5 h-5 text-[#ef9248]" />
              <span className="text-gray-400 text-sm">Total Roles</span>
            </div>
            <div className="text-2xl font-bold text-white">{roles.length}</div>
          </div>
          <div className="bg-[#2a2a2a] rounded-lg p-4 border border-gray-700">
            <div className="flex items-center gap-3 mb-2">
              <Key className="w-5 h-5 text-blue-500" />
              <span className="text-gray-400 text-sm">Permissions</span>
            </div>
            <div className="text-2xl font-bold text-white">{permissions.length}</div>
          </div>
          <div className="bg-[#2a2a2a] rounded-lg p-4 border border-gray-700">
            <div className="flex items-center gap-3 mb-2">
              <Users className="w-5 h-5 text-green-500" />
              <span className="text-gray-400 text-sm">Total Users</span>
            </div>
            <div className="text-2xl font-bold text-white">
              {roles.reduce((sum, role) => sum + role.userCount, 0)}
            </div>
          </div>
          <div className="bg-[#2a2a2a] rounded-lg p-4 border border-gray-700">
            <div className="flex items-center gap-3 mb-2">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              <span className="text-gray-400 text-sm">High Risk Perms</span>
            </div>
            <div className="text-2xl font-bold text-white">
              {permissions.filter(p => p.riskLevel === 'high').length}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-[#2a2a2a] p-1 rounded-lg">
          {(['roles', 'permissions', 'matrix'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 px-4 py-2 rounded-md transition-all ${
                activeTab === tab
                  ? 'bg-[#ef9248] text-black'
                  : 'text-gray-400 hover:text-white hover:bg-[#333333]'
              }`}
            >
              {tab === 'matrix' ? 'Permission Matrix' : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'roles' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {roles.sort((a, b) => a.priority - b.priority).map((role) => (
                <div
                  key={role.id}
                  className="bg-[#2a2a2a] rounded-lg p-6 border border-gray-700 hover:border-[#ef9248] transition-colors"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: role.color }}
                        />
                        <h3 className="font-semibold text-white text-lg">{role.name}</h3>
                        {role.isSystem && (
                          <span className="px-2 py-1 bg-gray-700 text-xs rounded text-gray-300">
                            System
                          </span>
                        )}
                      </div>
                      <p className="text-gray-400 text-sm">{role.description}</p>
                    </div>
                    <div className="flex gap-1">
                      <button
                        onClick={() => setSelectedRole(role)}
                        className="p-1 text-gray-400 hover:text-white"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {!role.isSystem && (
                        <>
                          <button
                            onClick={() => {
                              setSelectedRole(role);
                              setIsEditingRole(true);
                            }}
                            className="p-1 text-gray-400 hover:text-[#ef9248]"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deleteRole(role.id)}
                            className="p-1 text-gray-400 hover:text-red-500"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-sm">Users</span>
                      <span className="text-white font-medium">{role.userCount}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-sm">Permissions</span>
                      <span className="text-white font-medium">{role.permissions.length}</span>
                    </div>
                    <div className="pt-3 border-t border-gray-700">
                      <div className="flex flex-wrap gap-1">
                        {role.permissions.slice(0, 3).map((perm) => (
                          <span key={perm} className="px-2 py-1 bg-[#333333] text-xs rounded text-gray-300">
                            {perm.split('.')[0]}
                          </span>
                        ))}
                        {role.permissions.length > 3 && (
                          <span className="px-2 py-1 bg-[#333333] text-xs rounded text-gray-400">
                            +{role.permissions.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'permissions' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {groupPermissionsByCategory().map((group) => (
                <div key={group.category} className="bg-[#2a2a2a] rounded-lg border border-gray-700">
                  <div className="p-4 border-b border-gray-700">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{getCategoryIcon(group.category)}</span>
                      <h3 className="font-semibold text-white capitalize">{group.category}</h3>
                      <span className="px-2 py-1 bg-[#333333] text-xs rounded text-gray-300">
                        {group.permissions.length} permissions
                      </span>
                    </div>
                  </div>
                  <div className="divide-y divide-gray-700">
                    {group.permissions.map((permission) => (
                      <div key={permission.id} className="p-4 hover:bg-[#333333] transition-colors">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="flex items-center gap-3 mb-1">
                              <h4 className="font-medium text-white">{permission.name}</h4>
                              <code className="px-2 py-1 bg-[#333333] text-xs rounded text-[#ef9248] font-mono">
                                {permission.code}
                              </code>
                              <span className={`text-sm ${getRiskLevelColor(permission.riskLevel)}`}>
                                {permission.riskLevel} risk
                              </span>
                            </div>
                            <p className="text-gray-400 text-sm">{permission.description}</p>
                          </div>
                          <div className="text-gray-400">
                            {roles.filter(r => r.permissions.includes(permission.code)).length} roles
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'matrix' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-[#2a2a2a] rounded-lg border border-gray-700 overflow-x-auto"
            >
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="p-4 text-left text-gray-400 font-medium">Permission</th>
                    {roles.map((role) => (
                      <th key={role.id} className="p-4 text-center min-w-[120px]">
                        <div className="flex flex-col items-center gap-1">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: role.color }}
                          />
                          <span className="text-white font-medium text-sm">{role.name}</span>
                          <span className="text-gray-500 text-xs">{role.userCount} users</span>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {permissions.map((permission, idx) => (
                    <tr
                      key={permission.id}
                      className={`border-b border-gray-700 ${
                        idx % 2 === 0 ? 'bg-[#2a2a2a]' : 'bg-[#262626]'
                      } hover:bg-[#333333] transition-colors`}
                    >
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <span>{getCategoryIcon(permission.category)}</span>
                          <div>
                            <div className="text-white font-medium">{permission.name}</div>
                            <div className="flex items-center gap-2 mt-1">
                              <code className="text-xs text-gray-500">{permission.code}</code>
                              <span className={`text-xs ${getRiskLevelColor(permission.riskLevel)}`}>
                                {permission.riskLevel}
                              </span>
                            </div>
                          </div>
                        </div>
                      </td>
                      {roles.map((role) => (
                        <td key={role.id} className="p-4 text-center">
                          <button
                            onClick={() => !role.isSystem && togglePermission(role.id, permission.code)}
                            disabled={role.isSystem}
                            className={`w-8 h-8 rounded flex items-center justify-center mx-auto transition-colors ${
                              role.permissions.includes(permission.code)
                                ? 'bg-[#ef9248] text-black'
                                : 'bg-[#333333] text-gray-600 hover:bg-[#404040]'
                            } ${role.isSystem ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
                          >
                            {role.permissions.includes(permission.code) && (
                              <CheckSquare className="w-4 h-4" />
                            )}
                          </button>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Create Role Modal */}
        {showCreateRole && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-[#2a2a2a] rounded-lg p-6 max-w-2xl w-full border border-gray-700 max-h-[80vh] overflow-y-auto"
            >
              <h2 className="text-xl font-bold text-white mb-6">Create New Role</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-400 text-sm mb-2">Role Name</label>
                  <input
                    type="text"
                    value={newRole.name || ''}
                    onChange={(e) => setNewRole({ ...newRole, name: e.target.value })}
                    className="w-full bg-[#333333] text-white rounded-lg px-4 py-2 border border-gray-600 focus:border-[#ef9248] focus:outline-none"
                    placeholder="e.g., Project Manager"
                  />
                </div>
                
                <div>
                  <label className="block text-gray-400 text-sm mb-2">Description</label>
                  <textarea
                    value={newRole.description || ''}
                    onChange={(e) => setNewRole({ ...newRole, description: e.target.value })}
                    className="w-full bg-[#333333] text-white rounded-lg px-4 py-2 border border-gray-600 focus:border-[#ef9248] focus:outline-none resize-none"
                    rows={3}
                    placeholder="Describe the role's responsibilities..."
                  />
                </div>
                
                <div>
                  <label className="block text-gray-400 text-sm mb-2">Role Color</label>
                  <div className="flex gap-2">
                    {['#ef9248', '#ef4444', '#3b82f6', '#10b981', '#8b5cf6', '#6b7280'].map((color) => (
                      <button
                        key={color}
                        onClick={() => setNewRole({ ...newRole, color })}
                        className={`w-10 h-10 rounded-lg border-2 ${
                          newRole.color === color ? 'border-white' : 'border-transparent'
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-gray-400 text-sm mb-2">Permissions</label>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {groupPermissionsByCategory().map((group) => (
                      <div key={group.category} className="bg-[#333333] rounded-lg p-3">
                        <h4 className="font-medium text-white mb-2 capitalize flex items-center gap-2">
                          <span>{getCategoryIcon(group.category)}</span>
                          {group.category}
                        </h4>
                        <div className="grid grid-cols-2 gap-2">
                          {group.permissions.map((permission) => (
                            <label
                              key={permission.id}
                              className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer hover:text-white"
                            >
                              <input
                                type="checkbox"
                                checked={newRole.permissions?.includes(permission.code) || false}
                                onChange={(e) => {
                                  const perms = newRole.permissions || [];
                                  setNewRole({
                                    ...newRole,
                                    permissions: e.target.checked
                                      ? [...perms, permission.code]
                                      : perms.filter(p => p !== permission.code)
                                  });
                                }}
                                className="rounded border-gray-600 bg-[#212121] text-[#ef9248] focus:ring-[#ef9248]"
                              />
                              {permission.name}
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3 mt-6">
                <button
                  onClick={createRole}
                  className="flex-1 px-4 py-2 bg-[#ef9248] text-black rounded-lg hover:bg-[#ff9f50] transition-colors"
                >
                  Create Role
                </button>
                <button
                  onClick={() => {
                    setShowCreateRole(false);
                    setNewRole({ name: '', description: '', permissions: [], color: '#ef9248' });
                  }}
                  className="flex-1 px-4 py-2 bg-[#333333] text-white rounded-lg hover:bg-[#404040] transition-colors"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PermissionManager;