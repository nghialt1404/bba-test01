***Phạm vi của biến***
- var: không bị giới hạn bởi cặp ngoặc nhọn
- let/const: bị giới hạn bởi cặp ngoặc nhọn. Ra ngoài sẽ bị undefined

***Break&Continue***
- Break: Dùng để thoát vòng lặp ngay lập tức tại điều kiện thoả
- Continue: Dùng để bỏ qua phần còn lại và tiếp tục chạy sang lần lặp tiếp theo

***Condition***

- If () { code } else { code }
- Toán tử điều kiện : cách viết ngắn gọn if...else (điền kiện)? "giá trị 1" : "giá trị 2"

***Loop***
- for.. in loop: Dùng để duyệt qua thuộc tính của một object: for (let key in object){code}
- forEach: method của Array dùng để duyệt qua các phần tử cuả mảng: arr.forEach(function(value))

***Utils Function***
**String Utils**
- trim(),trimStart(),trimEnd()
- toLowerCase(),toUpperCase()
- includes() - bao gồm chuỗi con
- split - tách chuỗi theo điều kiện
- replace() - thay thế chuỗi
**Array Utils**
- push(),unshift,splice(<vị trí>,0,phần tử cần thêm vào)
- pop(),shift, splice(<vị trí>,<số lượng phần tử cần xoá >)
- find - tìm giá trị đầu tiên hợp lệ , filter - tìm tất cả giá trị hợp lệ
- map - áp dụng lên từng phần tử của mảng
- sort((a,b)=>a-b),sort((a,b)=>b-a) 