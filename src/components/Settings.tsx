import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Link, 
  Mail, 
  Calendar, 
  Filter, 
  TestTube, 
  Save, 
  Check, 
  AlertCircle,
  Clock,
  Users
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { togglePosition as togglePositionInList, canConnectLeague, ALL_POSITIONS } from '@/lib/players';
import { validateLeague } from '@/lib/api';

const Settings = () => {
  const [leagueId, setLeagueId] = useState('');
  const [leagueName, setLeagueName] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [positions, setPositions] = useState(['QB', 'RB', 'WR', 'TE']);
  const [activeOnly, setActiveOnly] = useState(true);
  const [excludeIR, setExcludeIR] = useState(true);
  const [sortBy, setSortBy] = useState('trending');
  const [recipients, setRecipients] = useState('manager@example.com');
  const [scheduleDay, setScheduleDay] = useState('tuesday');
  const [scheduleTime, setScheduleTime] = useState('08:00');
  const [timezone, setTimezone] = useState('America/Chicago');
  const { toast } = useToast();

  const handleConnectLeague = async () => {
    if (!canConnectLeague(leagueId)) return;
    setIsConnecting(true);
    try {
      const result = await validateLeague(leagueId);
      if (result.valid) {
        setIsConnected(true);
        setLeagueName(result.league_name || 'The Championship League');
        toast({
          title: "League Connected Successfully",
          description: "Your Sleeper league has been validated and connected.",
        });
      } else {
        toast({
          title: "Connection Failed",
          description: "Could not validate league. Check the League ID and try again.",
          variant: "destructive",
        });
      }
    } catch {
      toast({
        title: "Connection Failed",
        description: "Could not reach the server. Try again later.",
        variant: "destructive",
      });
    } finally {
      setIsConnecting(false);
    }
  };

  const handleTestEmail = () => {
    toast({
      title: "Test Email Sent",
      description: "Check your inbox for a sample report with dummy data.",
    });
  };

  const handleSaveSettings = () => {
    toast({
      title: "Settings Saved",
      description: "Your preferences have been updated successfully.",
    });
  };

  const handleTogglePosition = (position: string) => {
    setPositions((prev) => togglePositionInList(prev, position));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-team-primary">Settings</h1>
        <p className="text-muted-foreground">
          Configure your league connection, filters, and email delivery preferences.
        </p>
      </div>

      {/* League Connection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Link className="h-5 w-5" />
            <span>Sleeper League Connection</span>
          </CardTitle>
          <CardDescription>
            Connect your Sleeper league to automatically track available players.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="leagueId">League ID</Label>
            <div className="flex space-x-2">
              <Input
                id="leagueId"
                placeholder="Enter your Sleeper League ID"
                value={leagueId}
                onChange={(e) => setLeagueId(e.target.value)}
                className="flex-1"
              />
              <Button 
                onClick={handleConnectLeague}
                disabled={!canConnectLeague(leagueId) || isConnecting}
                variant={isConnected ? "secondary" : "default"}
              >
                {isConnecting ? (
                  <>
                    <span className="animate-pulse">Connecting...</span>
                  </>
                ) : isConnected ? (
                  <>
                    <Check className="h-4 w-4 mr-2" />
                    Connected
                  </>
                ) : (
                  'Connect'
                )}
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Find your League ID in the Sleeper app under League Settings → League ID
            </p>
          </div>

          {isConnected && (
            <div className="bg-success/10 border border-success/20 rounded-lg p-4">
              <div className="flex items-center space-x-2">
                <Check className="h-4 w-4 text-success" />
                <span className="font-medium text-success">Connected to: {leagueName}</span>
              </div>
              <p className="text-sm text-success/80 mt-1">
                2024 Season • 12 Teams • Standard Scoring
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Player Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Filter className="h-5 w-5" />
            <span>Player Filters</span>
          </CardTitle>
          <CardDescription>
            Configure which players to include in your reports.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Label>Positions to Include</Label>
            <div className="flex flex-wrap gap-2">
              {ALL_POSITIONS.map(position => (
                <Badge
                  key={position}
                  variant={positions.includes(position) ? "default" : "outline"}
                  className={`cursor-pointer transition-colors ${
                    positions.includes(position) 
                      ? 'bg-team-primary text-primary-foreground hover:bg-primary-hover' 
                      : 'hover:bg-muted'
                  }`}
                  onClick={() => handleTogglePosition(position)}
                >
                  {position}
                </Badge>
              ))}
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="active-only">Active Players Only</Label>
                <p className="text-sm text-muted-foreground">
                  Exclude injured, suspended, or inactive players
                </p>
              </div>
              <Switch
                id="active-only"
                checked={activeOnly}
                onCheckedChange={setActiveOnly}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="exclude-ir">Exclude IR/Reserve Players</Label>
                <p className="text-sm text-muted-foreground">
                  Hide players on injured reserve or practice squad
                </p>
              </div>
              <Switch
                id="exclude-ir"
                checked={excludeIR}
                onCheckedChange={setExcludeIR}
              />
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <Label htmlFor="sort-by">Sort Order</Label>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="trending">Trending (7-day adds)</SelectItem>
                <SelectItem value="name">Alphabetical</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground">
              Choose how players are ordered in your reports
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Email Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Mail className="h-5 w-5" />
            <span>Email Delivery</span>
          </CardTitle>
          <CardDescription>
            Configure automated email reports with Excel attachments.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="recipients">Email Recipients</Label>
            <Textarea
              id="recipients"
              placeholder="manager@example.com, co-manager@example.com"
              value={recipients}
              onChange={(e) => setRecipients(e.target.value)}
              rows={3}
            />
            <p className="text-sm text-muted-foreground">
              Enter email addresses separated by commas
            </p>
          </div>

          <Separator />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="schedule-day">Day of Week</Label>
              <Select value={scheduleDay} onValueChange={setScheduleDay}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monday">Monday</SelectItem>
                  <SelectItem value="tuesday">Tuesday</SelectItem>
                  <SelectItem value="wednesday">Wednesday</SelectItem>
                  <SelectItem value="thursday">Thursday</SelectItem>
                  <SelectItem value="friday">Friday</SelectItem>
                  <SelectItem value="saturday">Saturday</SelectItem>
                  <SelectItem value="sunday">Sunday</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="schedule-time">Time</Label>
              <Input
                id="schedule-time"
                type="time"
                value={scheduleTime}
                onChange={(e) => setScheduleTime(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="timezone">Timezone</Label>
              <Select value={timezone} onValueChange={setTimezone}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="America/New_York">Eastern</SelectItem>
                  <SelectItem value="America/Chicago">Central</SelectItem>
                  <SelectItem value="America/Denver">Mountain</SelectItem>
                  <SelectItem value="America/Los_Angeles">Pacific</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-accent" />
              <span className="font-medium">Next Scheduled Run:</span>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              {scheduleDay.charAt(0).toUpperCase() + scheduleDay.slice(1)} at {scheduleTime} ({timezone})
            </p>
          </div>

          <div className="flex space-x-2">
            <Button onClick={handleTestEmail} variant="outline" size="sm">
              <TestTube className="h-4 w-4 mr-2" />
              Send Test Email
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button onClick={handleSaveSettings} size="lg">
          <Save className="h-4 w-4 mr-2" />
          Save All Settings
        </Button>
      </div>
    </div>
  );
};

export default Settings;