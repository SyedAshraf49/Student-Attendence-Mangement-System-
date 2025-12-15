import React, { useEffect, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { useI18n } from '../context/I18nContext';

// College location (mock) - Centered in San Francisco for demo
const COLLEGE_LAT = 37.7749;
const COLLEGE_LON = -122.4194;
const MAX_DISTANCE_METERS = 500; // 500 meters radius

function getDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371e3; // metres
  const φ1 = lat1 * Math.PI/180; // φ, λ in radians
  const φ2 = lat2 * Math.PI/180;
  const Δφ = (lat2-lat1) * Math.PI/180;
  const Δλ = (lon2-lon1) * Math.PI/180;

  const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
            Math.cos(φ1) * Math.cos(φ2) *
            Math.sin(Δλ/2) * Math.sin(Δλ/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

  return R * c; // in metres
}

const QRCodeScannerPage: React.FC<{ onScanSuccess: () => void }> = ({ onScanSuccess }) => {
    const { t } = useI18n();
    const [scanResult, setScanResult] = useState<string | null>(null);
    const [message, setMessage] = useState<string | null>(t('qrScannerPage.initializing'));
    const [isError, setIsError] = useState(false);

    useEffect(() => {
        const scanner = new Html5Qrcode('qr-reader');
        const config = { fps: 10, qrbox: { width: 250, height: 250 }, aspectRatio: 1.0 };

        const startScanning = async () => {
          try {
            await scanner.start({ facingMode: "environment" }, config, onScanSuccessCallback, onScanErrorCallback);
            setMessage(t('qrScannerPage.prompt'));
          } catch(err) {
            console.error(err);
            setMessage(t('qrScannerPage.errorStart'));
            setIsError(true);
          }
        };

        startScanning();

        return () => {
            scanner.stop().catch(err => console.error("Failed to stop scanner", err));
        };
    }, [t]);

    const onScanSuccessCallback = (decodedText: string) => {
        setScanResult(decodedText);
        verifyAndMarkAttendance(decodedText);
    };

    const onScanErrorCallback = (errorMessage: string) => {
        // This callback can be noisy. It's often best to ignore it.
    };

    const verifyAndMarkAttendance = (qrData: string) => {
        setMessage(t('qrScannerPage.verifying'));
        // 1. Verify QR Data
        try {
            const data = JSON.parse(qrData);
            if (!data.class || !data.subject || !data.date) {
                setMessage(t('qrScannerPage.invalidFormat'));
                setIsError(true);
                return;
            }
            console.log("QR Data Verified:", data);
        } catch (e) {
            setMessage(t('qrScannerPage.invalidCode'));
            setIsError(true);
            return;
        }

        // 2. Geolocation Check
        setMessage(t('qrScannerPage.checkingLocation'));
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const distance = getDistance(
                    position.coords.latitude, 
                    position.coords.longitude, 
                    COLLEGE_LAT, 
                    COLLEGE_LON
                );

                if (distance > MAX_DISTANCE_METERS) {
                    setMessage(t('qrScannerPage.tooFar', distance.toFixed(0), MAX_DISTANCE_METERS));
                    setIsError(true);
                    return;
                }
                
                // 3. Mark attendance
                setMessage(t('qrScannerPage.success'));
                setIsError(false);
                // In a real app, send this to the backend
                setTimeout(onScanSuccess, 2000); // Redirect after 2 seconds
            },
            () => {
                setMessage(t('qrScannerPage.locationError'));
                setIsError(true);
            },
            { enableHighAccuracy: true }
        );
    }

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">{t('qrScannerPage.pageTitle')}</h1>
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md max-w-lg mx-auto">
                <div id="qr-reader" style={{ width: '100%' }}></div>
                {message && (
                  <p className={`mt-4 text-center font-semibold ${isError ? 'text-red-500' : 'text-green-500'}`}>
                    {message}
                  </p>
                )}
            </div>
        </div>
    );
};

export default QRCodeScannerPage;