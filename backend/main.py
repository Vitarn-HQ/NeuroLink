from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import time
import random
import numpy as np
from scipy import signal

app = FastAPI(title="NeuroLink API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Simulated BCI signal processing
class BCISignalProcessor:
    def __init__(self):
        self.sampling_rate = 256  # Hz
        self.channels = 8  # EEG channels
        self.is_recording = False
        self.recording_start = None
    
    def generate_eeg_signal(self, duration=1):
        """
        Generate simulated EEG signals with different frequency bands:
        - Delta (0.5-4 Hz): Deep sleep
        - Theta (4-8 Hz): Drowsiness/meditation
        - Alpha (8-13 Hz): Relaxed awareness
        - Beta (13-30 Hz): Active thinking
        - Gamma (30-100 Hz): Cognitive processing
        """
        t = np.linspace(0, duration, int(self.sampling_rate * duration))
        
        # Generate different brain waves
        delta = 0.5 * np.sin(2 * np.pi * 2 * t) + 0.1 * np.random.randn(len(t))
        theta = 0.3 * np.sin(2 * np.pi * 6 * t) + 0.1 * np.random.randn(len(t))
        alpha = 0.4 * np.sin(2 * np.pi * 10 * t) + 0.1 * np.random.randn(len(t))
        beta = 0.3 * np.sin(2 * np.pi * 20 * t) + 0.1 * np.random.randn(len(t))
        gamma = 0.2 * np.sin(2 * np.pi * 40 * t) + 0.1 * np.random.randn(len(t))
        
        # Combine waves with varying weights based on "brain state"
        combined = delta + theta + alpha + beta + gamma
        
        return {
            "alpha": float(np.mean(np.abs(alpha))),
            "beta": float(np.mean(np.abs(beta))),
            "gamma": float(np.mean(np.abs(gamma))),
            "theta": float(np.mean(np.abs(theta))),
            "delta": float(np.mean(np.abs(delta)))
        }
    
    def detect_command(self, signal_data):
        """
        Simulate command detection from neural patterns.
        In production, this would use:
        - CSP (Common Spatial Patterns) for feature extraction
        - LDA/SVM classifiers for pattern recognition
        - Deep learning (CNN/RNN) for complex patterns
        """
        patterns = {
            "motor_imagery_left": {"alpha": 0.8, "beta": 0.3},
            "motor_imagery_right": {"alpha": 0.7, "beta": 0.4},
            "attention_focus": {"beta": 0.9, "gamma": 0.6},
            "relaxation": {"alpha": 0.9, "theta": 0.7}
        }
        
        # Simple pattern matching (production would use ML)
        if signal_data["beta"] > 0.7 and signal_data["gamma"] > 0.5:
            return "attention_focus"
        elif signal_data["alpha"] > 0.8:
            return "relaxation"
        elif signal_data["alpha"] > 0.6 and signal_data["beta"] < 0.4:
            return "motor_imagery_left"
        else:
            return "idle"

processor = BCISignalProcessor()

# Simulated commands
voice_commands = [
    {"id": 1, "name": "Scroll Up", "pattern": "Beta wave surge", "accuracy": 92},
    {"id": 2, "name": "Scroll Down", "pattern": "Alpha wave increase", "accuracy": 89},
    {"id": 3, "name": "Select", "pattern": "Gamma burst", "accuracy": 95},
    {"id": 4, "name": "Back", "pattern": "Theta wave pattern", "accuracy": 87},
    {"id": 5, "name": "Voice Input", "pattern": "Motor imagery left", "accuracy": 91}
]

class RecordingRequest(BaseModel):
    action: str  # 'start' or 'stop'

class CommandRequest(BaseModel):
    command_id: int

@app.get("/")
async def root():
    return {"message": "NeuroLink API - BCI Accessibility Platform"}

@app.get("/signals")
async def get_signals():
    """
    Get real-time EEG signal data.
    In production, this would stream from actual BCI hardware:
    - Emotiv EPOC+
    - OpenBCI
    - Muse Headband
    - Neuralink (future)
    """
    signals = []
    current_time = time.time()
    
    for i in range(10):
        signal = processor.generate_eeg_signal()
        signals.append({
            "time": f"{i}s",
            "alpha": round(signal["alpha"], 3),
            "beta": round(signal["beta"], 3),
            "gamma": round(signal["gamma"], 3),
            "theta": round(signal["theta"], 3),
            "delta": round(signal["delta"], 3)
        })
    
    return signals

@app.get("/commands")
async def get_commands():
    return voice_commands

@app.post("/record")
async def toggle_recording(request: RecordingRequest):
    """
    Start/stop neural signal recording for calibration.
    In production, this would:
    - Record raw EEG data
    - Store with timestamp
    - Create training datasets
    - Update user-specific models
    """
    if request.action == "start":
        processor.is_recording = True
        processor.recording_start = time.time()
        return {"state": "recording", "message": "Recording started"}
    elif request.action == "stop":
        processor.is_recording = False
        duration = time.time() - processor.recording_start if processor.recording_start else 0
        return {"state": "idle", "message": f"Recording stopped. Duration: {duration:.2f}s"}
    else:
        raise HTTPException(status_code=400, detail="Invalid action")

@app.post("/execute")
async def execute_command(request: CommandRequest):
    """
    Execute a detected command.
    In production, this would:
    - Send command to accessibility API
    - Trigger system actions
    - Log for analytics
    - Provide haptic feedback
    """
    command = next((c for c in voice_commands if c["id"] == request.command_id), None)
    if not command:
        raise HTTPException(status_code=404, detail="Command not found")
    
    # Simulate command execution
    execution_time = random.uniform(0.01, 0.05)
    
    return {
        "success": True,
        "command": command["name"],
        "execution_time": round(execution_time * 1000, 2),
        "timestamp": time.time()
    }

@app.get("/calibration")
async def get_calibration_status():
    """
    Get calibration status for the BCI system.
    Calibration is needed for:
    - Individual brain pattern recognition
    - Baseline signal establishment
    - Noise floor measurement
    - Channel impedance checking
    """
    return {
        "calibrated": True,
        "last_calibration": "2024-01-15T10:30:00Z",
        "channels_status": {
            "Fp1": "good",
            "Fp2": "good",
            "F3": "good",
            "F4": "good",
            "C3": "acceptable",
            "C4": "good",
            "P3": "good",
            "P4": "good"
        },
        "noise_level": 0.02,
        "signal_quality": 0.94
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8002)
