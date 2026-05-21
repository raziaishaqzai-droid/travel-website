"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useLanguage } from "@/contexts/language-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus, Edit2, Trash2, MapPin, Star, Users, Building2, Plane, Search } from "lucide-react";
import { fetchDestinations, addDestination, updateDestination, deleteDestination } from "@/services/api";

interface Destination {
  id: string;
  name: string;
  country: string;
  continent: string;
  image: string;
  price: number;
  rating: number;
  description: string;
}

const continents = ["Asia", "Europe", "North America", "South America", "Africa", "Oceania"];

export default function AdminPage() {
  const { t } = useLanguage();
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [editingDestination, setEditingDestination] = useState<Destination | null>(null);
  const [destinationToDelete, setDestinationToDelete] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Destination>>({
    name: "",
    country: "",
    continent: "Asia",
    image: "",
    price: 0,
    rating: 4.5,
    description: "",
  });

  // Load destinations from API
  useEffect(() => {
    loadDestinations();
  }, []);

  const loadDestinations = async () => {
    try {
      setLoading(true);
      const data = await fetchDestinations();
      setDestinations(data);
    } catch (error) {
      console.error("Failed to load destinations:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredDestinations = destinations.filter(
    (dest) =>
      dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openAddDialog = () => {
    setEditingDestination(null);
    setFormData({
      name: "",
      country: "",
      continent: "Asia",
      image: "",
      price: 0,
      rating: 4.5,
      description: "",
    });
    setIsDialogOpen(true);
  };

  const openEditDialog = (dest: Destination) => {
    setEditingDestination(dest);
    setFormData(dest);
    setIsDialogOpen(true);
  };

  const openDeleteDialog = (id: string) => {
    setDestinationToDelete(id);
    setIsDeleteDialogOpen(true);
  };

  const handleSave = async () => {
    if (!formData.name || !formData.country || !formData.image) {
      alert("Please fill in all required fields");
      return;
    }

    try {
      if (editingDestination) {
        // Update existing destination
        const updated = await updateDestination(editingDestination.id, formData);
        setDestinations((prev) =>
          prev.map((dest) => (dest.id === editingDestination.id ? updated : dest))
        );
      } else {
        // Add new destination
        const newDestination: Omit<Destination, "id"> = {
          name: formData.name || "",
          country: formData.country || "",
          continent: formData.continent || "Asia",
          image: formData.image || "",
          price: formData.price || 0,
          rating: formData.rating || 4.5,
          description: formData.description || "",
        };
        const added = await addDestination(newDestination);
        setDestinations((prev) => [...prev, added]);
      }
      setIsDialogOpen(false);
      loadDestinations(); // Reload to be safe
    } catch (error) {
      console.error("Failed to save destination:", error);
      alert("Failed to save. Please try again.");
    }
  };

  const handleDelete = async () => {
    if (destinationToDelete) {
      try {
        await deleteDestination(destinationToDelete);
        setDestinations((prev) => prev.filter((dest) => dest.id !== destinationToDelete));
        setIsDeleteDialogOpen(false);
        setDestinationToDelete(null);
      } catch (error) {
        console.error("Failed to delete destination:", error);
        alert("Failed to delete. Please try again.");
      }
    }
  };

  // Stats
  const stats = [
    { icon: MapPin, label: "Total Destinations", value: destinations.length },
    { icon: Users, label: "Total Travelers", value: "50K+" },
    { icon: Building2, label: "Partner Hotels", value: "500+" },
    { icon: Plane, label: "Active Bookings", value: "1.2K" },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading destinations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary/30">
      {/* Header */}
      <div className="bg-primary text-primary-foreground py-8">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-bold mb-2">{t("admin")} Dashboard</h1>
          <p className="text-primary-foreground/80">Manage your destinations and content</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <Card key={stat.label} className="border-0 shadow-md">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Destinations Management */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl">Manage Destinations</CardTitle>
              <p className="text-muted-foreground text-sm">Add, edit, or remove travel destinations</p>
            </div>
            <Button onClick={openAddDialog} className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Plus className="mr-2 h-4 w-4" />
              {t("addDestination")}
            </Button>
          </CardHeader>
          <CardContent>
            {/* Search */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search destinations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Image</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Country</TableHead>
                    <TableHead>Continent</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredDestinations.map((dest) => (
                    <TableRow key={dest.id}>
                      <TableCell>
                        <div className="relative w-16 h-12 rounded overflow-hidden">
                          <Image src={dest.image} alt={dest.name} fill className="object-cover" />
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">{dest.name}</TableCell>
                      <TableCell>{dest.country}</TableCell>
                      <TableCell>{dest.continent}</TableCell>
                      <TableCell>${dest.price}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                          {dest.rating}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => openEditDialog(dest)}
                            aria-label={`Edit ${dest.name}`}
                          >
                            <Edit2 className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => openDeleteDialog(dest.id)}
                            className="text-destructive hover:text-destructive"
                            aria-label={`Delete ${dest.name}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {filteredDestinations.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                No destinations found
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editingDestination ? t("editDestination") : t("addDestination")}
            </DialogTitle>
            <DialogDescription>
              {editingDestination
                ? "Update the destination details below"
                : "Fill in the details to add a new destination"}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Name *</Label>
                <Input
                  value={formData.name || ""}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Paris"
                />
              </div>
              <div className="space-y-2">
                <Label>Country *</Label>
                <Input
                  value={formData.country || ""}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  placeholder="France"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Continent</Label>
                <Select
                  value={formData.continent}
                  onValueChange={(value) => setFormData({ ...formData, continent: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {continents.map((c) => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Price ($)</Label>
                <Input
                  type="number"
                  value={formData.price || ""}
                  onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                  placeholder="1200"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Rating</Label>
                <Input
                  type="number"
                  step="0.1"
                  min="0"
                  max="5"
                  value={formData.rating || ""}
                  onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
                  placeholder="4.5"
                />
              </div>
              <div className="space-y-2">
                <Label>Image URL *</Label>
                <Input
                  value={formData.image || ""}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="https://..."
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={formData.description || ""}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe this destination..."
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              {t("cancel")}
            </Button>
            <Button onClick={handleSave} className="bg-primary text-primary-foreground hover:bg-primary/90">
              {t("save")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Deletion</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this destination? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>
              {t("cancel")}
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              {t("deleteDestination")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}