
import React from 'react';
import PropTypes from 'prop-types';
import styles from './loader.css';

const fakeFiles = [
    'wafflescript/core/runtime.js',
    'wafflescript/core/renderer.js',
    'wafflescript/core/blocks.js',
    'wafflescript/core/extensions.js',
    'wafflescript/assets/sprites.json',
    'wafflescript/assets/backdrops.json',
    'wafflescript/assets/costumes.json',
    'wafflescript/assets/sounds.json',
    'wafflescript/editor/interface.js',
    'wafflescript/editor/workspace.js',
    'wafflescript/editor/toolbox.js',
    'wafflescript/editor/stage.js',
    'wafflescript/editor/targets.js',
    'wafflescript/editor/menus.js',
    'wafflescript/editor/themes.js',
    'wafflescript/editor/translations.js',
    'wafflescript/project/metadata.json',
    'wafflescript/project/variables.json',
    'wafflescript/project/lists.json',
    'wafflescript/project/blocks.json',
    'wafflescript/project/monitors.json',
    'wafflescript/project/extensions.json',
    'wafflescript/graphics/textures.bin',
    'wafflescript/graphics/effects.bin',
    'wafflescript/graphics/fonts.bin',
    'wafflescript/audio/soundbank.bin',
    'wafflescript/audio/decoder.js',
    'wafflescript/ai/waffle-ai.js',
    'wafflescript/ai/interface.js',
    'wafflescript/ui/components.js',
    'wafflescript/ui/styles.css',
    'wafflescript/ui/animations.js',
    'wafflescript/system/config.json',
    'wafflescript/system/preferences.json',
    'wafflescript/system/compatibility.js',
    'wafflescript/system/initialization.js',
    'wafflescript/system/finalize.js'
];

const LoaderComponent = ({
    isFullScreen,
    loadingState,
    progress
}) => {
    const percentage = Math.max(0, Math.min(100, progress));

    const visibleFileCount = Math.max(
        1,
        Math.ceil((fakeFiles.length * percentage) / 100)
    );

    const visibleFiles = fakeFiles.slice(
        Math.max(0, visibleFileCount - 5),
        visibleFileCount
    );

    const title = percentage >= 100
        ? 'Workspace ready!'
        : loadingState === 'FETCHING_WITH_ID'
            ? 'Fetching project data'
            : loadingState === 'FETCHING_NEW_DEFAULT'
                ? 'Fetching starter project'
                : loadingState === 'LOADING_VM_WITH_ID' ||
                  loadingState === 'LOADING_VM_NEW_DEFAULT' ||
                  loadingState === 'LOADING_VM_FILE_UPLOAD'
                    ? 'Loading project into editor'
                    : 'Starting WaffleScript';

    const detail = percentage >= 100
        ? 'Everything is ready!'
        : `Preparing ${fakeFiles[visibleFileCount - 1]}`;

    const patternRows = Array.from(
        {length: 24},
        (_, index) => (
            <div className={styles.patternLine} key={index}>
                {'>_ WAFFLESCRIPT   >_ WAFFLESCRIPT   >_ WAFFLESCRIPT'}
            </div>
        )
    );

    return (
        <div
            className={`${styles.background} ${
                isFullScreen ? styles.fullscreen : ''
            }`}
            role="status"
            aria-live="polite"
            aria-label={`Loading WaffleScript: ${Math.round(percentage)} percent`}
        >
            <div className={styles.pattern}>
                {patternRows}
            </div>

            <div className={styles.loaderFrame}>
                <div className={styles.loaderContent}>
                    <div className={styles.logo}>
                        WAFFLESCRIPT
                    </div>

                    <div className={styles.loadingTitle}>
                        {title}
                    </div>

                    <div className={styles.loadingDetail}>
                        {detail}
                    </div>

                    <div className={styles.progressInfo}>
                        <span>LOADING FILES</span>
                        <span>{Math.round(percentage)}%</span>
                    </div>

                    <div
                        className={styles.progressTrack}
                        aria-hidden="true"
                    >
                        <div
                            className={styles.progressFill}
                            style={{width: `${percentage}%`}}
                        />
                    </div>

                    <div
                        style={{
                            marginTop: '18px',
                            minHeight: '82px',
                            fontFamily: 'monospace',
                            fontSize: '10px',
                            lineHeight: '17px',
                            color: '#805522',
                            overflow: 'hidden'
                        }}
                    >
                        {visibleFiles.map(file => (
                            <div key={file}>
                                <span style={{color: '#176BFF'}}>
                                    {'>'}
                                </span>{' '}
                                {file}
                                <span style={{color: '#368B42'}}>
                                    {'  OK'}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className={styles.footerText}>
                        {percentage >= 100
                            ? 'INITIALIZATION COMPLETE'
                            : 'PLEASE WAIT WHILE YOUR WORKSPACE INITIALIZES'}
                    </div>
                </div>
            </div>
        </div>
    );
};

LoaderComponent.propTypes = {
    isFullScreen: PropTypes.bool,
    loadingState: PropTypes.string,
    progress: PropTypes.number
};

LoaderComponent.defaultProps = {
    isFullScreen: false,
    loadingState: '',
    progress: 0
};

export default LoaderComponent;
