import bindAll from 'lodash.bindall';
import PropTypes from 'prop-types';
import React from 'react';
import VM from 'scratch-vm';
import {defineMessages, injectIntl, intlShape} from 'react-intl';

import extensionLibraryContent from '../lib/libraries/extensions/index.jsx';

import LibraryComponent from '../components/library/library.jsx';
import extensionIcon from '../components/action-menu/icon--sprite.svg';

const messages = defineMessages({
    extensionTitle: {
        defaultMessage: 'Choose an Extension',
        description: 'Heading for the extension library',
        id: 'gui.extensionLibrary.chooseAnExtension'
    },
    extensionUrl: {
        defaultMessage: 'Enter the URL of the extension',
        description: 'Prompt for unoffical extension url',
        id: 'gui.extensionLibrary.extensionUrl'
    },
    programming: {
        id: 'gui.extensionLibrary.category.programming',
        defaultMessage: 'Programming',
        description: 'Programming extension category'
    },
    creative: {
        id: 'gui.extensionLibrary.category.creative',
        defaultMessage: 'Creative',
        description: 'Creative extension category'
    },
    sensing: {
        id: 'gui.extensionLibrary.category.sensing',
        defaultMessage: 'Sensing',
        description: 'Sensing extension category'
    },
    aiLanguage: {
        id: 'gui.extensionLibrary.category.aiLanguage',
        defaultMessage: 'AI & Language',
        description: 'AI and language extension category'
    },
    hardware: {
        id: 'gui.extensionLibrary.category.hardware',
        defaultMessage: 'Hardware',
        description: 'Hardware extension category'
    }
});

const extensionCategories = {
    music: 'creative',
    pen: 'creative',
    videoSensing: 'sensing',
    text2speech: 'ai & language',
    translate: 'ai & language',
    makeymakey: 'hardware',
    microbit: 'hardware',
    ev3: 'hardware',
    boost: 'hardware',
    wedo2: 'hardware',
    gdxfor: 'hardware'
};

const categoryTags = [
    {tag: 'programming', intlLabel: messages.programming},
    {tag: 'creative', intlLabel: messages.creative},
    {tag: 'sensing', intlLabel: messages.sensing},
    {tag: 'ai & language', intlLabel: messages.aiLanguage},
    {tag: 'hardware', intlLabel: messages.hardware}
];

class ExtensionLibrary extends React.PureComponent {
    constructor (props) {
        super(props);
        bindAll(this, [
            'handleItemSelect'
        ]);
        this.state = {
            addedExtensions: {}
        };
    }
    handleItemSelect (item) {
        const id = item.extensionId;
        const url = item.extensionURL ? item.extensionURL : id;

        if (!item.disabled && id) {
            const markAdded = () => {
                this.setState(prevState => ({
                    addedExtensions: {
                        ...prevState.addedExtensions,
                        [id]: true
                    }
                }), () => this.props.onCategorySelected(id));
            };

            if (this.props.vm.extensionManager.isExtensionLoaded(url)) {
                markAdded();
            } else {
                this.props.vm.extensionManager.loadExtensionURL(url).then(markAdded);
            }
        }
    }
    render () {
        const extensionLibraryThumbnailData = extensionLibraryContent
            .map(extension => {
                const id = extension.extensionId;
                const url = extension.extensionURL || id;
                const added = Boolean(
                    this.state.addedExtensions[id] ||
                    this.props.vm.extensionManager.isExtensionLoaded(url)
                );

                return {
                    rawURL: extension.iconURL || extensionIcon,
                    tags: [extensionCategories[id] || 'hardware'],
                    added,
                    ...extension
                };
            })
            .sort((a, b) => {
                const getName = extension => (
                    typeof extension.name === 'string' ?
                        extension.name :
                        this.props.intl.formatMessage(extension.name.props)
                );
                return getName(a).localeCompare(
                    getName(b),
                    undefined,
                    {sensitivity: 'base'}
                );
            });

        return (
            <LibraryComponent
                data={extensionLibraryThumbnailData}
                filterable
                tags={categoryTags}
                id="extensionLibrary"
                title={this.props.intl.formatMessage(messages.extensionTitle)}
                visible={this.props.visible}
                onItemSelected={this.handleItemSelect}
                onRequestClose={this.props.onRequestClose}
            />
        );
    }
}

ExtensionLibrary.propTypes = {
    intl: intlShape.isRequired,
    onCategorySelected: PropTypes.func,
    onRequestClose: PropTypes.func,
    visible: PropTypes.bool,
    vm: PropTypes.instanceOf(VM).isRequired
};

export default injectIntl(ExtensionLibrary);
