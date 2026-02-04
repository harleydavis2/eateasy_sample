'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
    Settings,
    Building2,
    Clock,
    DollarSign,
    Bell,
    Mail,
    Shield,
    Palette,
    Globe,
    Save,
    RotateCcw,
    AlertCircle,
    CheckCircle2
} from 'lucide-react';

export default function SettingsPage() {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Mall Settings</h2>
                    <p className="text-muted-foreground mt-1">Configure your mall and food court settings</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="w-full md:w-auto">
                        <RotateCcw className="mr-2 h-4 w-4" />
                        Reset
                    </Button>
                    <Button className="w-full md:w-auto">
                        <Save className="mr-2 h-4 w-4" />
                        Save Changes
                    </Button>
                </div>
            </div>

            {/* Alert Banner */}
            <Card className="border-l-4 border-l-blue-500 bg-blue-50/50">
                <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                        <div>
                            <p className="font-semibold text-blue-900">Settings Information</p>
                            <p className="text-sm text-blue-700 mt-1">
                                Changes to these settings will affect all food courts and kitchens in your mall.
                                Make sure to review before saving.
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
                {/* Mall Information */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <Building2 className="h-5 w-5 text-primary" />
                            <CardTitle>Mall Information</CardTitle>
                        </div>
                        <CardDescription>Basic details about your mall</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <label className="text-sm font-medium mb-2 block">Mall Name</label>
                            <Input defaultValue="Phoenix Mall" />
                        </div>
                        <div>
                            <label className="text-sm font-medium mb-2 block">Location</label>
                            <Input defaultValue="Mumbai, Maharashtra" />
                        </div>
                        <div>
                            <label className="text-sm font-medium mb-2 block">Address</label>
                            <Input defaultValue="123 Main Street, Andheri West" />
                        </div>
                        <div>
                            <label className="text-sm font-medium mb-2 block">Contact Number</label>
                            <Input defaultValue="+91 22 1234 5678" />
                        </div>
                    </CardContent>
                </Card>

                {/* Operating Hours */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <Clock className="h-5 w-5 text-primary" />
                            <CardTitle>Operating Hours</CardTitle>
                        </div>
                        <CardDescription>Set mall and food court timings</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <label className="text-sm font-medium mb-2 block">Mall Opening Time</label>
                            <Input type="time" defaultValue="10:00" />
                        </div>
                        <div>
                            <label className="text-sm font-medium mb-2 block">Mall Closing Time</label>
                            <Input type="time" defaultValue="22:00" />
                        </div>
                        <div>
                            <label className="text-sm font-medium mb-2 block">Food Court Opening Time</label>
                            <Input type="time" defaultValue="11:00" />
                        </div>
                        <div>
                            <label className="text-sm font-medium mb-2 block">Food Court Closing Time</label>
                            <Input type="time" defaultValue="21:30" />
                        </div>
                    </CardContent>
                </Card>

                {/* Commission & Fees */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <DollarSign className="h-5 w-5 text-primary" />
                            <CardTitle>Commission & Fees</CardTitle>
                        </div>
                        <CardDescription>Configure pricing and commission rates</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <label className="text-sm font-medium mb-2 block">
                                Platform Commission (%)
                            </label>
                            <Input type="number" defaultValue="15" min="0" max="100" />
                            <p className="text-xs text-muted-foreground mt-1">
                                Percentage charged on each order
                            </p>
                        </div>
                        <div>
                            <label className="text-sm font-medium mb-2 block">
                                Monthly Rent per Kitchen (₹)
                            </label>
                            <Input type="number" defaultValue="25000" />
                            <p className="text-xs text-muted-foreground mt-1">
                                Fixed monthly rental fee
                            </p>
                        </div>
                        <div>
                            <label className="text-sm font-medium mb-2 block">
                                Minimum Order Value (₹)
                            </label>
                            <Input type="number" defaultValue="100" />
                        </div>
                        <div>
                            <label className="text-sm font-medium mb-2 block">
                                Delivery Fee (₹)
                            </label>
                            <Input type="number" defaultValue="20" />
                        </div>
                    </CardContent>
                </Card>

                {/* Notifications */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <Bell className="h-5 w-5 text-primary" />
                            <CardTitle>Notification Settings</CardTitle>
                        </div>
                        <CardDescription>Manage notification preferences</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between p-3 rounded-lg border">
                            <div className="flex items-center gap-3">
                                <Mail className="h-4 w-4 text-muted-foreground" />
                                <div>
                                    <p className="font-medium text-sm">Email Notifications</p>
                                    <p className="text-xs text-muted-foreground">Receive updates via email</p>
                                </div>
                            </div>
                            <Badge className="bg-green-600">Enabled</Badge>
                        </div>

                        <div className="flex items-center justify-between p-3 rounded-lg border">
                            <div className="flex items-center gap-3">
                                <Bell className="h-4 w-4 text-muted-foreground" />
                                <div>
                                    <p className="font-medium text-sm">Order Alerts</p>
                                    <p className="text-xs text-muted-foreground">Get notified of new orders</p>
                                </div>
                            </div>
                            <Badge className="bg-green-600">Enabled</Badge>
                        </div>

                        <div className="flex items-center justify-between p-3 rounded-lg border">
                            <div className="flex items-center gap-3">
                                <AlertCircle className="h-4 w-4 text-muted-foreground" />
                                <div>
                                    <p className="font-medium text-sm">Issue Alerts</p>
                                    <p className="text-xs text-muted-foreground">Critical system notifications</p>
                                </div>
                            </div>
                            <Badge className="bg-green-600">Enabled</Badge>
                        </div>

                        <div className="flex items-center justify-between p-3 rounded-lg border">
                            <div className="flex items-center gap-3">
                                <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
                                <div>
                                    <p className="font-medium text-sm">Settlement Reminders</p>
                                    <p className="text-xs text-muted-foreground">Payment processing updates</p>
                                </div>
                            </div>
                            <Badge className="bg-green-600">Enabled</Badge>
                        </div>
                    </CardContent>
                </Card>

                {/* Security */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <Shield className="h-5 w-5 text-primary" />
                            <CardTitle>Security Settings</CardTitle>
                        </div>
                        <CardDescription>Manage security and access control</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <label className="text-sm font-medium mb-2 block">Admin Email</label>
                            <Input type="email" defaultValue="admin@phoenixmall.com" />
                        </div>
                        <div>
                            <Button variant="outline" className="w-full">
                                Change Password
                            </Button>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-lg border">
                            <div>
                                <p className="font-medium text-sm">Two-Factor Authentication</p>
                                <p className="text-xs text-muted-foreground">Extra security for your account</p>
                            </div>
                            <Badge className="bg-gray-600">Disabled</Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-lg border">
                            <div>
                                <p className="font-medium text-sm">Session Timeout</p>
                                <p className="text-xs text-muted-foreground">Auto logout after inactivity</p>
                            </div>
                            <Badge className="bg-green-600">30 mins</Badge>
                        </div>
                    </CardContent>
                </Card>

                {/* Display Preferences */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <Palette className="h-5 w-5 text-primary" />
                            <CardTitle>Display Preferences</CardTitle>
                        </div>
                        <CardDescription>Customize your dashboard appearance</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <label className="text-sm font-medium mb-2 block">Theme</label>
                            <div className="grid grid-cols-2 gap-2">
                                <Button variant="outline" className="justify-start">
                                    <div className="w-4 h-4 rounded-full bg-white border-2 mr-2"></div>
                                    Light
                                </Button>
                                <Button variant="outline" className="justify-start">
                                    <div className="w-4 h-4 rounded-full bg-gray-900 mr-2"></div>
                                    Dark
                                </Button>
                            </div>
                        </div>
                        <div>
                            <label className="text-sm font-medium mb-2 block">Language</label>
                            <div className="flex items-center gap-2 p-3 rounded-lg border">
                                <Globe className="h-4 w-4 text-muted-foreground" />
                                <span className="text-sm">English (US)</span>
                            </div>
                        </div>
                        <div>
                            <label className="text-sm font-medium mb-2 block">Currency</label>
                            <Input defaultValue="INR (₹)" disabled />
                        </div>
                        <div>
                            <label className="text-sm font-medium mb-2 block">Date Format</label>
                            <Input defaultValue="DD/MM/YYYY" disabled />
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Save Actions */}
            <Card className="border-l-4 border-l-green-500 bg-green-50/50">
                <CardContent className="p-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-start gap-3">
                            <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                            <div>
                                <p className="font-semibold text-green-900">Ready to Save?</p>
                                <p className="text-sm text-green-700 mt-1">
                                    Review all changes before saving. You can reset to default values anytime.
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline">Cancel</Button>
                            <Button className="bg-green-600 hover:bg-green-700">
                                <Save className="mr-2 h-4 w-4" />
                                Save All Changes
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
