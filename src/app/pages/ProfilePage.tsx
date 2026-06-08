import { useState } from 'react';
import { MapPin, Star, Package, Edit2, Settings } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { mockProducts, mockReviews } from '../data/mockData';
import { toast } from 'sonner';

export function ProfilePage({ onNavigate, userId }: { onNavigate: (page: string, data?: any) => void; userId?: string }) {
  const { user, updateProfile } = useAuth();
  const { t } = useLanguage();
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: user?.name || '',
    location: user?.location || '',
    businessInfo: user?.businessInfo || ''
  });

  const isOwnProfile = !userId || userId === user?.id;
  const profileUser = isOwnProfile ? user : {
    id: userId,
    name: 'Profile User',
    rating: 4.5,
    reviewCount: 50
  };

  const userListings = mockProducts.filter(p => p.sellerId === (profileUser?.id || user?.id));
  const userReviews = mockReviews.filter(r => r.targetId === (profileUser?.id || user?.id));

  const handleSaveProfile = () => {
    updateProfile(editForm);
    setIsEditing(false);
    toast.success('Profile updated successfully!');
  };

  if (!user && isOwnProfile) {
    return (
      <div className="text-center py-12">
        <p className="mb-4">Please login to view your profile</p>
        <Button onClick={() => onNavigate('login')}>Login</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <Avatar className="size-24">
              <AvatarImage src={user?.avatar} />
              <AvatarFallback className="text-2xl">{user?.name[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h1 className="mb-1">{user?.name}</h1>
                  {user?.location && (
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <MapPin className="size-4" />
                      <span>{user.location}</span>
                    </div>
                  )}
                </div>
                {isOwnProfile && (
                  <Dialog open={isEditing} onOpenChange={setIsEditing}>
                    <DialogTrigger asChild>
                      <Button variant="outline">
                        <Edit2 className="size-4 mr-2" />
                        Edit Profile
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Edit Profile</DialogTitle>
                        <DialogDescription>
                          Update your profile information
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="edit-name">Name</Label>
                          <Input
                            id="edit-name"
                            value={editForm.name}
                            onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="edit-location">Location</Label>
                          <Input
                            id="edit-location"
                            value={editForm.location}
                            onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="edit-business">Business Information</Label>
                          <Textarea
                            id="edit-business"
                            value={editForm.businessInfo}
                            onChange={(e) => setEditForm({ ...editForm, businessInfo: e.target.value })}
                          />
                        </div>
                        <Button onClick={handleSaveProfile} className="w-full">
                          Save Changes
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                )}
              </div>
              <div className="flex items-center gap-4 mt-4">
                <div className="flex items-center gap-1">
                  <Star className="size-5 fill-yellow-400 text-yellow-400" />
                  <span className="text-xl">{user?.rating}</span>
                  <span className="text-muted-foreground">({user?.reviewCount} reviews)</span>
                </div>
                <div className="flex items-center gap-1">
                  <Package className="size-5" />
                  <span>{userListings.length} listings</span>
                </div>
              </div>
              {user?.businessInfo && (
                <p className="mt-4 text-muted-foreground">{user.businessInfo}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="listings" className="space-y-4">
        <TabsList>
          <TabsTrigger value="listings">Listings ({userListings.length})</TabsTrigger>
          <TabsTrigger value="reviews">Reviews ({userReviews.length})</TabsTrigger>
          {isOwnProfile && <TabsTrigger value="settings">Settings</TabsTrigger>}
        </TabsList>

        {/* Listings Tab */}
        <TabsContent value="listings" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userListings.map((product) => (
              <Card
                key={product.id}
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => onNavigate('product-detail', { productId: product.id })}
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-4 space-y-2">
                  <h3 className="line-clamp-1">{product.title}</h3>
                  <p className="text-2xl text-primary">
                    {product.price.toLocaleString()} {product.currency}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="size-4" />
                    <span>{product.location}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          {userListings.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <Package className="size-12 mx-auto mb-4 opacity-50" />
              <p>No listings yet</p>
              {isOwnProfile && (
                <Button className="mt-4" onClick={() => onNavigate('create-product')}>
                  Create Your First Listing
                </Button>
              )}
            </div>
          )}
        </TabsContent>

        {/* Reviews Tab */}
        <TabsContent value="reviews" className="space-y-4">
          {userReviews.map((review) => (
            <Card key={review.id}>
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <Avatar>
                    <AvatarImage src={review.userAvatar} />
                    <AvatarFallback>{review.userName[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium">{review.userName}</p>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`size-4 ${
                              i < review.rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-muted-foreground'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {review.timestamp.toLocaleDateString()}
                    </p>
                    <p>{review.comment}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          {userReviews.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <Star className="size-12 mx-auto mb-4 opacity-50" />
              <p>No reviews yet</p>
            </div>
          )}
        </TabsContent>

        {/* Settings Tab */}
        {isOwnProfile && (
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>Account Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input value={user?.email || ''} disabled />
                </div>
                <div className="space-y-2">
                  <Label>Phone</Label>
                  <Input value={user?.phone || ''} disabled />
                </div>
                <Button variant="outline">Change Password</Button>
                <Button variant="outline">Notification Preferences</Button>
                <Button variant="destructive">Delete Account</Button>
              </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}
