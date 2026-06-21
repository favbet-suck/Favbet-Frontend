import InnInfoComponent from './components/InnInfoComponent';
import MakePhotoOrUploadDocumentsButtons from './components/MakePhotoOrUploadDocumentsButtons';

export const PROFILE_DOCUMENTS_COMPONENTS_TYPE = {
  MAKE_PHOTO_OR_UPLOAD_DOCUMENTS_BUTTONS:
    'make-photo-or-upload-documents-buttons',
  INN_INFO: 'inn-info'
};

export const profileDocumentsComponentsMap = {
  [PROFILE_DOCUMENTS_COMPONENTS_TYPE.MAKE_PHOTO_OR_UPLOAD_DOCUMENTS_BUTTONS]:
    MakePhotoOrUploadDocumentsButtons,
  [PROFILE_DOCUMENTS_COMPONENTS_TYPE.INN_INFO]: InnInfoComponent
};
