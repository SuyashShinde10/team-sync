import React from 'react';
import ContentLoader from "react-content-loader";

const Skeleton = () => {
  // Matches the Dashboard styling
  const styles = {
    pageContainer: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', // Same gradient as Dashboard
      padding: '2rem',
    },
    header: {
      marginBottom: '2rem',
    },
    column: {
      background: 'rgba(255, 255, 255, 0.5)', // Same glass effect
      borderRadius: '16px',
      padding: '1rem',
      height: '100%',
      border: '1px solid rgba(255, 255, 255, 0.6)',
    }
  };

  return (
    <div style={styles.pageContainer}>
      {/* 1. Header Skeleton */}
      <div style={styles.header}>
         <ContentLoader 
            speed={2}
            width={400}
            height={50}
            viewBox="0 0 400 50"
            backgroundColor="#e0e0e0"
            foregroundColor="#f5f5f5"
         >
            <rect x="0" y="0" rx="4" ry="4" width="300" height="25" /> 
            <rect x="0" y="35" rx="3" ry="3" width="200" height="15" />
         </ContentLoader>
      </div>

      {/* 2. Three Columns Skeleton */}
      <div className="row g-4">
        {[1, 2, 3].map((item) => (
          <div key={item} className="col-md-4">
             <div style={styles.column}>
                {/* Column Header */}
                <ContentLoader 
                    speed={2}
                    width={'100%'}
                    height={40}
                    backgroundColor="#e0e0e0"
                    foregroundColor="#f5f5f5"
                >
                    <rect x="0" y="10" rx="4" ry="4" width="100" height="20" />
                </ContentLoader>

                {/* Task Cards */}
                <div className="mt-3">
                    <ContentLoader 
                        speed={2}
                        width={'100%'}
                        height={120}
                        backgroundColor="#fff"
                        foregroundColor="#f9f9f9"
                    >
                        <rect x="0" y="0" rx="10" ry="10" width="100%" height="100" />
                    </ContentLoader>
                    
                    <div className="mt-3"></div>

                    <ContentLoader 
                        speed={2}
                        width={'100%'}
                        height={120}
                        backgroundColor="#fff"
                        foregroundColor="#f9f9f9"
                    >
                        <rect x="0" y="0" rx="10" ry="10" width="100%" height="100" />
                    </ContentLoader>
                </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skeleton;