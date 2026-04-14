import React, {useState} from 'react';
import {useOutletContext} from "react-router";
import {UploadIcon} from "lucide-react";

const Upload = () => {
    const [file, setFile] = useState<File | null>(null)
    const [isDragging, setIsDragging] = useState(false)
    const [progress, setProgress] = useState(0)

    const {isSignedIn} = useOutletContext<AuthContext>()
    return (
        <div className="upload">
            {!file ?(<div className={`dropzone ${isDragging ? 'is-dragging' : ''}`}>
                <input
                    type="file"
                    className="drop-input"
                    accept=".jpg,.png,.png"
                    disabled={!isSignedIn}
                />

                <div className="drop-content">
                    <div className="drop-icon">
                        <UploadIcon size={20} />
                    </div>
                    <p>
                        {isSignedIn ? (
                            "Click to upload or drag and drop file"
                        ):("Sign in or sign up with Puter to upload")}
                    </p>
                    <p className="help"> Maximum file size 50 MB</p>
                </div>
            </div>) : (
                <div className="upload-status">
                    <div className="status-content">
                        <div className="status-icon"></div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Upload;