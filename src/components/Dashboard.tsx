import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Download, RefreshCw, Filter, TrendingUp, Users } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Mock data for demonstration
const mockPlayers = [
  { id: '1', name: 'DeAndre Hopkins', position: 'WR', team: 'TEN', status: 'Active', age: 31, trending: 1 },
  { id: '2', name: 'Ezekiel Elliott', position: 'RB', team: 'NE', status: 'Active', age: 28, trending: null },
  { id: '3', name: 'Hunter Henry', position: 'TE', team: 'NE', status: 'Active', age: 29, trending: 5 },
  { id: '4', name: 'Ryan Tannehill', position: 'QB', team: 'FA', status: 'Out', age: 35, trending: null },
  { id: '5', name: 'Michael Thomas', position: 'WR', team: 'NO', status: 'Questionable', age: 30, trending: 3 },
  { id: '6', name: 'Leonard Fournette', position: 'RB', team: 'FA', status: 'Active', age: 28, trending: 8 },
  { id: '7', name: 'Robbie Gould', position: 'K', team: 'SF', status: 'Active', age: 41, trending: null },
  { id: '8', name: 'Titans D/ST', position: 'DST', team: 'TEN', status: 'Active', age: null, trending: 2 },
];

const Dashboard = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [positionFilter, setPositionFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('trending');
  const { toast } = useToast();

  // Filter and sort players
  const filteredPlayers = mockPlayers
    .filter(player => {
      const matchesSearch = player.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           player.team.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPosition = positionFilter === 'all' || player.position === positionFilter;
      const matchesStatus = statusFilter === 'all' || player.status === statusFilter;
      return matchesSearch && matchesPosition && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'trending') {
        if (a.trending && b.trending) return a.trending - b.trending;
        if (a.trending && !b.trending) return -1;
        if (!a.trending && b.trending) return 1;
        return a.name.localeCompare(b.name);
      }
      return a.name.localeCompare(b.name);
    });

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      'Active': 'bg-player-active text-success-foreground',
      'Questionable': 'bg-player-questionable text-warning-foreground',
      'Out': 'bg-player-out text-destructive-foreground'
    };
    return variants[status] || 'bg-muted text-muted-foreground';
  };

  const handleExport = () => {
    toast({
      title: "Export Started",
      description: "Your Excel file will download shortly.",
    });
    // Mock export - in real app, this would call an API
  };

  const handleRefresh = () => {
    toast({
      title: "Data Refreshed",
      description: "Player data has been updated from Sleeper.",
    });
  };

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Players</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-team-primary">{filteredPlayers.length}</div>
            <p className="text-xs text-muted-foreground">
              Unrostered in your league
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Trending Players</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-team-accent">
              {filteredPlayers.filter(p => p.trending).length}
            </div>
            <p className="text-xs text-muted-foreground">
              Hot waiver wire adds
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Players</CardTitle>
            <Badge variant="outline" className="bg-player-active text-success-foreground">
              Active
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-player-active">
              {filteredPlayers.filter(p => p.status === 'Active').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Ready to play
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Actions */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <Filter className="h-5 w-5" />
                <span>Available Players</span>
              </CardTitle>
              <CardDescription>
                Filter and search unrostered players in your league
              </CardDescription>
            </div>
            <div className="flex space-x-2">
              <Button onClick={handleRefresh} variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button onClick={handleExport} variant="default" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export Excel
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Search and Filters */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search players..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={positionFilter} onValueChange={setPositionFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Position" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Positions</SelectItem>
                <SelectItem value="QB">QB</SelectItem>
                <SelectItem value="RB">RB</SelectItem>
                <SelectItem value="WR">WR</SelectItem>
                <SelectItem value="TE">TE</SelectItem>
                <SelectItem value="DST">DST</SelectItem>
                <SelectItem value="K">K</SelectItem>
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Questionable">Questionable</SelectItem>
                <SelectItem value="Out">Out</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger>
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="trending">Trending</SelectItem>
                <SelectItem value="name">Name</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Players Table */}
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="font-semibold">Player</TableHead>
                  <TableHead className="font-semibold">Position</TableHead>
                  <TableHead className="font-semibold">Team</TableHead>
                  <TableHead className="font-semibold">Status</TableHead>
                  <TableHead className="font-semibold">Age</TableHead>
                  <TableHead className="font-semibold">Trending</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPlayers.map((player) => (
                  <TableRow key={player.id} className="hover:bg-muted/50">
                    <TableCell className="font-medium">{player.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="font-mono">
                        {player.position}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-mono text-sm">{player.team}</TableCell>
                    <TableCell>
                      <Badge className={getStatusBadge(player.status)}>
                        {player.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{player.age || '-'}</TableCell>
                    <TableCell>
                      {player.trending ? (
                        <div className="flex items-center space-x-1">
                          <TrendingUp className="h-3 w-3 text-team-accent" />
                          <span className="text-sm font-medium text-team-accent">#{player.trending}</span>
                        </div>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredPlayers.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No players match your current filters.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;