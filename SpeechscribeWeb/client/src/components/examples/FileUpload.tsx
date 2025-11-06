import FileUpload from "../FileUpload";

export default function FileUploadExample() {
  return (
    <div className="max-w-2xl mx-auto p-4">
      <FileUpload
        onFileSelect={(file) => {
          console.log('File selected:', file.name);
        }}
      />
    </div>
  );
}
