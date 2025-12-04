'use client';

import { useState } from 'react';
import { Dashboard } from '@/components/Dashboard';
import { AssetSelection } from '@/components/AssetSelection';
import { CameraCapture } from '@/components/CameraCapture';
import { Processing } from '@/components/Processing';
import { ConfirmationCard } from '@/components/ConfirmationCard';
import { AssetDetail } from '@/components/AssetDetail';
import { Services } from '@/components/Services';
import { ServiceDetail } from '@/components/ServiceDetail';
import { Profile } from '@/components/Profile';
import { Navigation } from '@/components/Navigation';
import { SplashScreen } from '@/components/SplashScreen';
import type { AssetType, Asset, Service, Booking } from '@/types';

type Screen = 'dashboard' | 'selection' | 'camera' | 'processing' | 'confirmation' | 'detail' | 'services' | 'service-detail' | 'profile';
type Tab = 'home' | 'services' | 'profile';

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentTab, setCurrentTab] = useState<Tab>('home');
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');
  const [selectedAssetType, setSelectedAssetType] = useState<AssetType | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [currentAsset, setCurrentAsset] = useState<Asset | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  const handleStartAddAsset = () => {
    setCurrentScreen('selection');
  };

  const handleAssetTypeSelected = (type: AssetType) => {
    setSelectedAssetType(type);
    setCurrentScreen('camera');
  };

  const handleImageCaptured = (imageData: string) => {
    setCapturedImage(imageData);
    setCurrentScreen('processing');
    
    // Simulate AI processing delay
    setTimeout(() => {
      setCurrentScreen('confirmation');
    }, 3000);
  };

  const handleConfirm = (asset: Asset) => {
    setAssets([...assets, asset]);
    setCurrentAsset(asset);
    setCurrentScreen('detail');
  };

  const handleEdit = (asset: Asset) => {
    // Update the asset in the list
    setAssets(assets.map(a => a.id === asset.id ? asset : a));
    setCurrentAsset(asset);
  };

  const handleBackToDashboard = () => {
    setCurrentScreen('dashboard');
    setSelectedAssetType(null);
    setCapturedImage(null);
    setCurrentAsset(null);
  };

  const handleViewAsset = (asset: Asset) => {
    setCurrentAsset(asset);
    setCurrentScreen('detail');
  };

  const handleRetakePhoto = () => {
    setCapturedImage(null);
    setCurrentScreen('camera');
  };

  const handleCancelConfirmation = () => {
    setCurrentScreen('dashboard');
    setSelectedAssetType(null);
    setCapturedImage(null);
  };

  const handleTabChange = (tab: Tab) => {
    setCurrentTab(tab);
    if (tab === 'home') {
      setCurrentScreen('dashboard');
    } else if (tab === 'services') {
      setCurrentScreen('services');
    } else if (tab === 'profile') {
      setCurrentScreen('profile');
    }
  };

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service);
    setCurrentScreen('service-detail');
  };

  const handleBackToServices = () => {
    setCurrentScreen('services');
    setSelectedService(null);
  };

  const handleBookService = (booking: Booking) => {
    setBookings([...bookings, booking]);
    setCurrentScreen('services');
    setSelectedService(null);
  };

  // Show navigation for main tabs only
  const showNavigation = ['dashboard', 'services', 'profile'].includes(currentScreen);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {showNavigation && (
        <Navigation currentTab={currentTab} onTabChange={handleTabChange} />
      )}
      
      <div className={showNavigation ? 'pb-20 md:pb-0 md:pt-16' : ''}>
        {currentScreen === 'dashboard' && (
          <Dashboard 
            assets={assets} 
            onAddAsset={handleStartAddAsset}
            onViewAsset={handleViewAsset}
          />
        )}
        {currentScreen === 'selection' && (
          <AssetSelection 
            onSelectAssetType={handleAssetTypeSelected}
            onBack={handleBackToDashboard}
          />
        )}
        {currentScreen === 'camera' && selectedAssetType && (
          <CameraCapture 
            assetType={selectedAssetType}
            onCapture={handleImageCaptured}
            onBack={() => setCurrentScreen('selection')}
          />
        )}
        {currentScreen === 'processing' && (
          <Processing />
        )}
        {currentScreen === 'confirmation' && selectedAssetType && capturedImage && (
          <ConfirmationCard 
            assetType={selectedAssetType}
            image={capturedImage}
            onConfirm={handleConfirm}
            onRetake={handleRetakePhoto}
            onCancel={handleCancelConfirmation}
          />
        )}
        {currentScreen === 'detail' && currentAsset && (
          <AssetDetail 
            asset={currentAsset}
            onBack={handleBackToDashboard}
            onEdit={handleEdit}
          />
        )}
        {currentScreen === 'services' && (
          <Services 
            onServiceSelect={handleServiceSelect}
            bookings={bookings}
          />
        )}
        {currentScreen === 'service-detail' && selectedService && (
          <ServiceDetail 
            service={selectedService}
            onBack={handleBackToServices}
            onBook={handleBookService}
          />
        )}
        {currentScreen === 'profile' && (
          <Profile 
            assets={assets}
            bookings={bookings}
          />
        )}
      </div>
    </div>
  );
}

