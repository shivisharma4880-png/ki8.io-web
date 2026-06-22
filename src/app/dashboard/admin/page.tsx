'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar/Sidebar';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card/Card';
import { Button } from '@/components/ui/Button/Button';
import { Input } from '@/components/ui/Input/Input';
import { Select } from '@/components/ui/Select/Select';
import { Badge } from '@/components/ui/Badge/Badge';
import { Modal } from '@/components/ui/Modal/Modal';
import { Users, Shield, Database, Settings, BarChart3, Search, Plus, Edit, Trash2, Key, Lock, Server } from 'lucide-react';
import { ErrorBoundary } from '@/components/shared/ErrorBoundary/ErrorBoundary';
import { StatsCard } from '@/components/dashboard/StatsCard/StatsCard';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'partner' | 'support' | 'viewer';
  status: 'active' | 'inactive' | 'suspended';
  lastLogin: Date;
}

const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    role: 'admin',
    status: 'active',
    lastLogin: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    role: 'partner',
    status: 'active',
    lastLogin: new Date(Date.now() - 5 * 60 * 60 * 1000),
  },
  {
    id: '3',
    name: 'Bob Johnson',
    email: 'bob@example.com',
    role: 'support',
    status: 'active',
    lastLogin: new Date(Date.now() - 24 * 60 * 60 * 1000),
  },
];

export default function AdminDashboard() {
  const [activeSection, setActiveSection] = useState<'users' | 'security' | 'data' | 'system' | null>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [users] = useState<User[]>(mockUsers);
  const [userSearch, setUserSearch] = useState('');
  return (
    <ErrorBoundary>
      <div className="flex min-h-screen bg-bg-dark">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-heading font-bold mb-2">Admin Portal</h1>
              <p className="text-text-muted">Manage users, settings, and system configuration</p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatsCard
                title="Total Users"
                value="1,234"
                icon={<Users size={24} />}
                variant="primary"
              />
              <StatsCard
                title="Active Sessions"
                value="89"
                icon={<BarChart3 size={24} />}
                variant="success"
              />
              <StatsCard
                title="Security Alerts"
                value="0"
                icon={<Shield size={24} />}
                variant="success"
              />
              <StatsCard
                title="Database Size"
                value="2.4 GB"
                icon={<Database size={24} />}
                variant="default"
              />
            </div>

            {/* Admin Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <Card 
                className="hover:border-primary transition-colors cursor-pointer"
                onClick={() => setActiveSection('users')}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Users className="text-primary" size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading font-bold mb-2">User Management</h3>
                      <p className="text-sm text-text-muted mb-4">
                        Manage user accounts, roles, and permissions
                      </p>
                      <Button size="sm" variant="outline">Manage Users</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card 
                className="hover:border-primary transition-colors cursor-pointer"
                onClick={() => setActiveSection('security')}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Shield className="text-primary" size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading font-bold mb-2">Security Settings</h3>
                      <p className="text-sm text-text-muted mb-4">
                        Configure security policies and access controls
                      </p>
                      <Button size="sm" variant="outline">Security Settings</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card 
                className="hover:border-primary transition-colors cursor-pointer"
                onClick={() => setActiveSection('data')}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Database className="text-primary" size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading font-bold mb-2">Data Management</h3>
                      <p className="text-sm text-text-muted mb-4">
                        Manage assets, scans, and system data
                      </p>
                      <Button size="sm" variant="outline">Manage Data</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card 
                className="hover:border-primary transition-colors cursor-pointer"
                onClick={() => setActiveSection('system')}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Settings className="text-primary" size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading font-bold mb-2">System Settings</h3>
                      <p className="text-sm text-text-muted mb-4">
                        Configure system-wide settings and preferences
                      </p>
                      <Button size="sm" variant="outline">System Settings</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* User Management Section */}
            {activeSection === 'users' && (
              <Card className="mb-8">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>User Management</CardTitle>
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => setIsUserModalOpen(true)}>
                        <Plus className="mr-2" size={16} />
                        Add User
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => setActiveSection(null)}>
                        Close
                      </Button>
                    </div>
                  </div>
                  <div className="mt-4">
                    <Input
                      placeholder="Search users by name or email..."
                      value={userSearch}
                      onChange={(e) => setUserSearch(e.target.value)}
                      className="max-w-md"
                    />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">Name</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">Email</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">Role</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">Status</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">Last Login</th>
                          <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users
                          .filter(user => 
                            userSearch === '' ||
                            user.name.toLowerCase().includes(userSearch.toLowerCase()) ||
                            user.email.toLowerCase().includes(userSearch.toLowerCase())
                          )
                          .map((user) => (
                            <tr key={user.id} className="border-b border-border hover:bg-bg-dark transition-colors">
                              <td className="py-4 px-4">
                                <span className="text-text-main">{user.name}</span>
                              </td>
                              <td className="py-4 px-4">
                                <span className="text-text-main">{user.email}</span>
                              </td>
                              <td className="py-4 px-4">
                                <Badge variant="default">{user.role}</Badge>
                              </td>
                              <td className="py-4 px-4">
                                <Badge variant={user.status === 'active' ? 'success' : 'error'}>
                                  {user.status}
                                </Badge>
                              </td>
                              <td className="py-4 px-4">
                                <span className="text-sm text-text-muted">
                                  {user.lastLogin.toLocaleDateString()} {user.lastLogin.toLocaleTimeString()}
                                </span>
                              </td>
                              <td className="py-4 px-4">
                                <div className="flex gap-2">
                                  <Button size="sm" variant="outline" onClick={() => {
                                    setSelectedUser(user);
                                    setIsUserModalOpen(true);
                                  }}>
                                    <Edit size={14} />
                                  </Button>
                                  <Button size="sm" variant="outline">
                                    <Trash2 size={14} />
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Security Settings Section */}
            {activeSection === 'security' && (
              <Card className="mb-8">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Security Settings</CardTitle>
                    <Button variant="ghost" size="sm" onClick={() => setActiveSection(null)}>
                      Close
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-text-main mb-2 block">Password Policy</label>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-3 bg-bg-dark border border-border rounded-lg">
                            <span className="text-text-main">Minimum Password Length</span>
                            <Input type="number" defaultValue={8} className="w-20" />
                          </div>
                          <div className="flex items-center justify-between p-3 bg-bg-dark border border-border rounded-lg">
                            <span className="text-text-main">Require Special Characters</span>
                            <input type="checkbox" defaultChecked className="w-4 h-4" />
                          </div>
                          <div className="flex items-center justify-between p-3 bg-bg-dark border border-border rounded-lg">
                            <span className="text-text-main">Password Expiration (days)</span>
                            <Input type="number" defaultValue={90} className="w-20" />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-text-main mb-2 block">API Security</label>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-3 bg-bg-dark border border-border rounded-lg">
                            <span className="text-text-main">API Rate Limiting</span>
                            <input type="checkbox" defaultChecked className="w-4 h-4" />
                          </div>
                          <div className="flex items-center justify-between p-3 bg-bg-dark border border-border rounded-lg">
                            <span className="text-text-main">Max Requests per Minute</span>
                            <Input type="number" defaultValue={100} className="w-24" />
                          </div>
                          <div className="flex items-center justify-between p-3 bg-bg-dark border border-border rounded-lg">
                            <span className="text-text-main">Require API Key Rotation</span>
                            <input type="checkbox" className="w-4 h-4" />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-text-main mb-2 block">Access Control</label>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-3 bg-bg-dark border border-border rounded-lg">
                            <span className="text-text-main">Two-Factor Authentication</span>
                            <input type="checkbox" defaultChecked className="w-4 h-4" />
                          </div>
                          <div className="flex items-center justify-between p-3 bg-bg-dark border border-border rounded-lg">
                            <span className="text-text-main">Session Timeout (minutes)</span>
                            <Input type="number" defaultValue={30} className="w-24" />
                          </div>
                        </div>
                      </div>

                      <Button className="w-full">Save Security Settings</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Data Management Section */}
            {activeSection === 'data' && (
              <Card className="mb-8">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Data Management</CardTitle>
                    <Button variant="ghost" size="sm" onClick={() => setActiveSection(null)}>
                      Close
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Card variant="elevated">
                        <CardContent className="p-4">
                          <div className="text-2xl font-bold text-text-main mb-1">1,234</div>
                          <div className="text-sm text-text-muted">Total Assets</div>
                        </CardContent>
                      </Card>
                      <Card variant="elevated">
                        <CardContent className="p-4">
                          <div className="text-2xl font-bold text-text-main mb-1">45,678</div>
                          <div className="text-sm text-text-muted">Total Scans</div>
                        </CardContent>
                      </Card>
                      <Card variant="elevated">
                        <CardContent className="p-4">
                          <div className="text-2xl font-bold text-text-main mb-1">2.4 GB</div>
                          <div className="text-sm text-text-muted">Database Size</div>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium text-text-main mb-3">Data Operations</h4>
                        <div className="space-y-2">
                          <Button variant="outline" className="w-full justify-start">
                            <Database className="mr-2" size={16} />
                            Export All Assets Data
                          </Button>
                          <Button variant="outline" className="w-full justify-start">
                            <Database className="mr-2" size={16} />
                            Export Scan History
                          </Button>
                          <Button variant="outline" className="w-full justify-start">
                            <Database className="mr-2" size={16} />
                            Backup Database
                          </Button>
                          <Button variant="outline" className="w-full justify-start text-red-400 hover:text-red-300">
                            <Trash2 className="mr-2" size={16} />
                            Delete Old Scans (30+ days)
                          </Button>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium text-text-main mb-3">Data Retention</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-3 bg-bg-dark border border-border rounded-lg">
                            <span className="text-text-main">Scan Data Retention (days)</span>
                            <Input type="number" defaultValue={365} className="w-24" />
                          </div>
                          <div className="flex items-center justify-between p-3 bg-bg-dark border border-border rounded-lg">
                            <span className="text-text-main">Asset Data Retention</span>
                            <Select
                              options={[
                                { value: 'indefinite', label: 'Indefinite' },
                                { value: '365', label: '1 Year' },
                                { value: '730', label: '2 Years' },
                              ]}
                              value="indefinite"
                              className="w-32"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* System Settings Section */}
            {activeSection === 'system' && (
              <Card className="mb-8">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>System Settings</CardTitle>
                    <Button variant="ghost" size="sm" onClick={() => setActiveSection(null)}>
                      Close
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-medium text-text-main mb-3">General Settings</h4>
                      <div className="space-y-3">
                        <div className="p-3 bg-bg-dark border border-border rounded-lg">
                          <label className="text-sm font-medium text-text-main mb-2 block">System Name</label>
                          <Input defaultValue="Ki8.io" />
                        </div>
                        <div className="p-3 bg-bg-dark border border-border rounded-lg">
                          <label className="text-sm font-medium text-text-main mb-2 block">Default Timezone</label>
                          <Select
                            options={[
                              { value: 'utc', label: 'UTC' },
                              { value: 'est', label: 'Eastern Time' },
                              { value: 'pst', label: 'Pacific Time' },
                              { value: 'gmt', label: 'GMT' },
                            ]}
                            value="utc"
                          />
                        </div>
                        <div className="p-3 bg-bg-dark border border-border rounded-lg">
                          <label className="text-sm font-medium text-text-main mb-2 block">Default Language</label>
                          <Select
                            options={[
                              { value: 'en', label: 'English' },
                              { value: 'es', label: 'Spanish' },
                              { value: 'fr', label: 'French' },
                            ]}
                            value="en"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium text-text-main mb-3">Notification Settings</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-bg-dark border border-border rounded-lg">
                          <span className="text-text-main">Email Notifications</span>
                          <input type="checkbox" defaultChecked className="w-4 h-4" />
                        </div>
                        <div className="flex items-center justify-between p-3 bg-bg-dark border border-border rounded-lg">
                          <span className="text-text-main">System Alerts</span>
                          <input type="checkbox" defaultChecked className="w-4 h-4" />
                        </div>
                        <div className="flex items-center justify-between p-3 bg-bg-dark border border-border rounded-lg">
                          <span className="text-text-main">Maintenance Notifications</span>
                          <input type="checkbox" defaultChecked className="w-4 h-4" />
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium text-text-main mb-3">Performance</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-bg-dark border border-border rounded-lg">
                          <span className="text-text-main">Cache Duration (minutes)</span>
                          <Input type="number" defaultValue={15} className="w-24" />
                        </div>
                        <div className="flex items-center justify-between p-3 bg-bg-dark border border-border rounded-lg">
                          <span className="text-text-main">Enable CDN</span>
                          <input type="checkbox" defaultChecked className="w-4 h-4" />
                        </div>
                      </div>
                    </div>

                    <Button className="w-full">Save System Settings</Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Recent Activity */}
            {!activeSection && (
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 bg-bg-dark border border-border rounded-lg">
                      <p className="text-sm text-text-muted">No recent activity</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </main>
      </div>

      {/* User Modal */}
      <Modal
        isOpen={isUserModalOpen}
        onClose={() => {
          setIsUserModalOpen(false);
          setSelectedUser(null);
        }}
        title={selectedUser ? 'Edit User' : 'Add New User'}
        size="md"
      >
        <div className="space-y-4">
          <Input
            label="Full Name"
            placeholder="Enter full name"
            defaultValue={selectedUser?.name}
          />
          <Input
            label="Email"
            type="email"
            placeholder="Enter email address"
            defaultValue={selectedUser?.email}
          />
          <Select
            label="Role"
            options={[
              { value: 'admin', label: 'Admin' },
              { value: 'partner', label: 'Partner' },
              { value: 'support', label: 'Support' },
              { value: 'viewer', label: 'Viewer' },
            ]}
            value={selectedUser?.role || 'viewer'}
          />
          <Select
            label="Status"
            options={[
              { value: 'active', label: 'Active' },
              { value: 'inactive', label: 'Inactive' },
              { value: 'suspended', label: 'Suspended' },
            ]}
            value={selectedUser?.status || 'active'}
          />
          <div className="flex gap-3 pt-4">
            <Button className="flex-1">Save</Button>
            <Button variant="outline" onClick={() => {
              setIsUserModalOpen(false);
              setSelectedUser(null);
            }}>
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </ErrorBoundary>
  );
}
