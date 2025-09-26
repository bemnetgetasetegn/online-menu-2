import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { CafeItem, cafeCategories } from "../data/cafeData";

interface CafeItemFormProps {
  item?: CafeItem;
  onSave: (item: Omit<CafeItem, 'id'> & { id?: string }) => void;
  onCancel: () => void;
}

export function CafeItemForm({ item, onSave, onCancel }: CafeItemFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
    category: "",
    isVegan: false,
    isGlutenFree: false,
    isOrganic: false,
    caffeine: "" as "" | "none" | "light" | "medium" | "high",
  });

  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name,
        description: item.description,
        price: item.price.toString(),
        image: item.image,
        category: item.category,
        isVegan: item.isVegan || false,
        isGlutenFree: item.isGlutenFree || false,
        isOrganic: item.isOrganic || false,
        caffeine: item.caffeine || "",
      });
    }
  }, [item]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.description || !formData.price || !formData.category) {
      return;
    }

    const cafeItem = {
      ...(item && { id: item.id }),
      name: formData.name,
      description: formData.description,
      price: parseFloat(formData.price),
      image: formData.image || "https://images.unsplash.com/photo-1666873903780-396269c73a54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGVjaWFsdHklMjBjb2ZmZWUlMjBiZWFuc3xlbnwxfHx8fDE3NTg3MzU1MjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: formData.category,
      isVegan: formData.isVegan,
      isGlutenFree: formData.isGlutenFree,
      isOrganic: formData.isOrganic,
      ...(formData.caffeine && { caffeine: formData.caffeine as "none" | "light" | "medium" | "high" }),
    };

    onSave(cafeItem);
  };

  return (
    <Card className="max-w-2xl">
      <CardHeader>
        <CardTitle>{item ? "Edit Cafe Item" : "Add New Cafe Item"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Item name"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="price">Price *</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="0.00"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe the item..."
              rows={3}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="image">Image URL</Label>
            <Input
              id="image"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              placeholder="https://..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {cafeCategories.slice(1).map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="caffeine">Caffeine Level</Label>
              <Select
                value={formData.caffeine}
                onValueChange={(value) => setFormData({ ...formData, caffeine: value as "" | "none" | "light" | "medium" | "high" })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select caffeine level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Not applicable</SelectItem>
                  <SelectItem value="none">Caffeine Free</SelectItem>
                  <SelectItem value="light">Light Caffeine</SelectItem>
                  <SelectItem value="medium">Medium Caffeine</SelectItem>
                  <SelectItem value="high">High Caffeine</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-4">
            <Label>Item Properties</Label>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="vegan"
                  checked={formData.isVegan}
                  onCheckedChange={(checked) => 
                    setFormData({ ...formData, isVegan: checked as boolean })
                  }
                />
                <Label htmlFor="vegan">Vegan</Label>
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="glutenFree"
                  checked={formData.isGlutenFree}
                  onCheckedChange={(checked) => 
                    setFormData({ ...formData, isGlutenFree: checked as boolean })
                  }
                />
                <Label htmlFor="glutenFree">Gluten Free</Label>
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="organic"
                  checked={formData.isOrganic}
                  onCheckedChange={(checked) => 
                    setFormData({ ...formData, isOrganic: checked as boolean })
                  }
                />
                <Label htmlFor="organic">Organic</Label>
              </div>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <Button type="submit" className="flex-1">
              {item ? "Update Item" : "Add Item"}
            </Button>
            <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}