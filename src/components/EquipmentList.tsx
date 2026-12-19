// รายการอุปกรณ์ทั้งหมด
//
import type { Equipment } from "../types";
// CP1
//   - เขียน interface ListProps ที่มี items: Equipment[]
//   - คืน <ul> ที่ใช้ items.map สร้าง <EquipmentRow> ทีละชิ้น ใส่ key={item.id}
//function BorrowButton() {
interface ListProps {
  items: Equipment[];
}
export function EquipmentList({ items }: ListProps) {
  return (
    <ul>
      {items.map((item) => (
        <li
          key={item.id}
          className={
            item.status === "available"
              ? "row free"
              : "row busy"
          }
        >
          {item.name}
          {" - "}
          {item.status === "available" ? "ว่าง" : "ถูกยืม"}
        </li>
      ))}
    </ul>
  );
}

// CP2
//   - รับ onBorrow, onReturn, onRemove จาก App แล้วส่งต่อให้ EquipmentRow
