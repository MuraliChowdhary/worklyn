import { Button } from "@/src/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card"
import { Badge } from "@/src/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/avatar"
import { Input } from "@/src/components/ui/input"
import { Progress } from "@/src/components/ui/progress"
import {
  LayoutDashboard, FolderKanban, Compass, MessageSquare,
  Users, User, Settings, HelpCircle, Bell, Search,
  Plus, TrendingUp, Clock, AlertCircle, Sparkles,
  ArrowRight, CheckCircle
} from "lucide-react"

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-background text-foreground">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-background flex flex-col">
        {/* Logo */}
        <div className="h-16 border-b border-border flex items-center px-6">
          <h1 className="text-xl font-bold">worklyn</h1>
        </div>

        {/* Quick Action */}
        <div className="p-4 border-b border-border">
          <Button className="w-full bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            New Project
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          <NavItem icon={LayoutDashboard} label="Dashboard" active />
          <NavItem icon={FolderKanban} label="Projects" />
          <NavItem icon={Compass} label="Discover" badge="5" />
          <NavItem icon={MessageSquare} label="Messages" badge="12" />
          <NavItem icon={Users} label="Network" />
          <NavItem icon={User} label="Profile" />
        </nav>

        {/* Bottom Section */}
        <div className="p-4 border-t border-border space-y-1">
          <NavItem icon={Settings} label="Settings" />
          <NavItem icon={HelpCircle} label="Help" />
        </div>

        {/* User Section */}
        <div className="p-4 border-t border-border flex items-center gap-3">
          <Avatar>
            <AvatarImage src="/avatar.jpg" />
            <AvatarFallback className="bg-blue-100 text-blue-700">SC</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-foreground truncate">Sarah Chen</div>
            <Badge variant="secondary" className="text-xs">Free Plan</Badge>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <header className="h-16 border-b border-border bg-background flex items-center justify-between px-8">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Good morning, Sarah 👋</h2>
            <p className="text-sm text-muted-foreground">Here&apos;s what&apos;s happening with your projects</p>
          </div>

          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search projects, people..."
                className="w-80 pl-10"
              />
            </div>

            {/* Notifications */}
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-red-500 rounded-full" />
            </Button>

            {/* Settings */}
            <Button variant="ghost" size="icon">
              <Settings className="h-5 w-5" />
            </Button>

            {/* Avatar */}
            <Avatar className="h-9 w-9">
              <AvatarFallback className="bg-blue-100 text-blue-700">SC</AvatarFallback>
            </Avatar>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-8 space-y-8">
          {/* Quick Stats */}
          <div className="grid grid-cols-4 gap-6">
            <StatCard
              label="Active Projects"
              value="3"
              trend="+2 new"
              trendUp
              icon={FolderKanban}
            />
            <StatCard
              label="Pending Invites"
              value="5"
              trend="Respond now"
              urgent
              icon={AlertCircle}
            />
            <StatCard
              label="New Messages"
              value="12"
              trend="3 unread"
              icon={MessageSquare}
            />
            <StatCard
              label="Profile Views"
              value="248"
              trend="+15%"
              trendUp
              icon={TrendingUp}
            />
          </div>

          {/* Action Required */}
          <Card className="border-l-4 border-l-red-500">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-red-500" />
                Action Required
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ActionItem
                icon={Clock}
                title="AI Research Project - Milestone due in 2 days"
                description="Review final report draft"
                action={<Button size="sm" variant="outline">View</Button>}
              />
              <ActionItem
                icon={Users}
                title='John invited you to "Mobile App Development"'
                description="Respond to collaboration request"
                action={
                  <div className="flex gap-2">
                    <Button size="sm" className="bg-green-600 hover:bg-green-700">Accept</Button>
                    <Button size="sm" variant="outline">Deny</Button>
                  </div>
                }
              />
              <ActionItem
                icon={User}
                title="Complete your profile to increase visibility"
                description="Add 3 more skills and a bio"
                action={<Button size="sm" variant="outline">Complete</Button>}
              />
            </CardContent>
          </Card>

          {/* Active Projects */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-foreground">Your Active Projects</h3>
              <Button variant="ghost" size="sm">
                View All
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <ProjectCard
                title="AI Chat Platform"
                progress={75}
                members={3}
                dueDate="5 days"
                status="on-track"
              />
              <ProjectCard
                title="Web Design Portfolio"
                progress={45}
                members={2}
                dueDate="2 weeks"
                status="on-track"
              />
              <ProjectCard
                title="Research Paper"
                progress={90}
                members={4}
                dueDate="today"
                status="urgent"
              />
            </div>
          </div>

          {/* Recommended Projects */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-foreground flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-blue-600" />
                Recommended for You
              </h3>
              <Button variant="ghost" size="sm">See More</Button>
            </div>

            <div className="space-y-4">
              <RecommendationCard
                title="SaaS Platform Development"
                lookingFor="Full-Stack Developer"
                match={95}
                skills={["React", "Node.js", "PostgreSQL"]}
                team={3}
                location="Remote"
              />
              <RecommendationCard
                title="Mobile App for Students"
                lookingFor="UI/UX Designer"
                match={87}
                skills={["Figma", "Mobile Design"]}
                team={2}
                location="Hybrid"
              />
            </div>
          </div>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ActivityItem
                text="Alex endorsed you for React"
                time="2 hours ago"
              />
              <ActivityItem
                text='New message in "AI Chatbot" project'
                time="4 hours ago"
              />
              <ActivityItem
                text="Milestone completed: MVP Launch"
                time="1 day ago"
                icon={<CheckCircle className="h-4 w-4 text-green-500" />}
              />
              <ActivityItem
                text='Michael joined "Mobile App" project'
                time="2 days ago"
              />
              <ActivityItem
                text="You connected with Sarah Chen"
                time="3 days ago"
              />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

// Components

function NavItem({
  icon: Icon,
  label,
  active = false,
  badge
}: {
  icon: any
  label: string
  active?: boolean
  badge?: string
}) {
  return (
    <button
      className={`
        w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors
        ${active
          ? 'bg-primary/10 text-primary'
          : 'text-muted-foreground hover:bg-muted'
        }
      `}
    >
      <Icon className="h-5 w-5" />
      <span className="flex-1 text-left">{label}</span>
      {badge && (
        <Badge variant="secondary" className="h-5 px-1.5 text-xs">
          {badge}
        </Badge>
      )}
    </button>
  )
}

function StatCard({
  label,
  value,
  trend,
  trendUp = false,
  urgent = false,
  icon: Icon
}: {
  label: string
  value: string
  trend: string
  trendUp?: boolean
  urgent?: boolean
  icon: any
}) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className={`p-2 rounded-lg ${urgent ? 'bg-destructive/10' : 'bg-blue-50'}`}>
            <Icon className={`h-5 w-5 ${urgent ? 'text-red-600' : 'text-blue-600'}`} />
          </div>
        </div>
        <div className="text-2xl font-bold text-foreground mb-1">{value}</div>
        <div className="text-sm text-muted-foreground mb-2">{label}</div>
        <div className={`text-xs font-medium ${trendUp ? 'text-green-600' : urgent ? 'text-red-600' : 'text-muted-foreground'
          }`}>
          {trend}
        </div>
      </CardContent>
    </Card>
  )
}

function ActionItem({
  icon: Icon,
  title,
  description,
  action
}: {
  icon: any
  title: string
  description: string
  action: React.ReactNode
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="mt-1">
        <Icon className="h-5 w-5 text-gray-400" />
      </div>
      <div className="flex-1">
        <div className="font-medium text-foreground">{title}</div>
        <div className="text-sm text-muted-foreground">{description}</div>
      </div>
      <div>{action}</div>
    </div>
  )
}

function ProjectCard({
  title,
  progress,
  members,
  dueDate,
  status
}: {
  title: string
  progress: number
  members: number
  dueDate: string
  status: 'on-track' | 'urgent'
}) {
  return (
    <Card className="hover:shadow-lg transition-shadow cursor-pointer">
      <CardContent className="p-6">
        <div className="mb-4">
          <h4 className="font-semibold text-foreground mb-2">{title}</h4>
          <Progress value={progress} className="h-2" />
          <div className="text-sm text-muted-foreground mt-2">{progress}% complete</div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex -space-x-2">
            {[...Array(members)].map((_, i) => (
              <Avatar key={i} className="h-7 w-7 border-2 border-white">
                <AvatarFallback className="bg-gray-200 text-xs">U{i + 1}</AvatarFallback>
              </Avatar>
            ))}
          </div>
          <Badge
            variant={status === 'urgent' ? 'destructive' : 'secondary'}
            className="text-xs"
          >
            Due: {dueDate}
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}

function RecommendationCard({
  title,
  lookingFor,
  match,
  skills,
  team,
  location
}: {
  title: string
  lookingFor: string
  match: number
  skills: string[]
  team: number
  location: string
}) {
  return (
    <Card className="hover:border-blue-300 transition-colors">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h4 className="font-semibold text-foreground mb-1">{title}</h4>
            <p className="text-sm text-muted-foreground">Looking for: <span className="font-medium">{lookingFor}</span></p>
          </div>
          <Badge className="bg-green-100 text-green-700 border-green-200">
            {match}% Match ⭐
          </Badge>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {skills.map((skill, i) => (
            <Badge key={i} variant="secondary" className="text-xs">
              {skill}
            </Badge>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Team: {team} members • {location}
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline">Learn More</Button>
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700">Interested</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function ActivityItem({
  text,
  time,
  icon
}: {
  text: string
  time: string
  icon?: React.ReactNode
}) {
  return (
    <div className="flex items-start gap-3">
      {icon || <div className="w-2 h-2 rounded-full bg-blue-400 mt-2" />}
      <div className="flex-1">
        <p className="text-sm text-foreground">{text}</p>
      </div>
      <span className="text-xs text-gray-500">{time}</span>
    </div>
  )
}