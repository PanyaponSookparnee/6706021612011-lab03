// custom hook สำหรับตั้งชื่อแท็บเบราว์เซอร์ (CP4)
import { useEffect } from "react";

export function useDocumentTitle(title: string): void {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
