
        let arr=[];
        let loop=true;
       while(loop){
        let menu=`
        -----------Menu Quản Lý Mảng-----------
        1.Nhập dãy số 
        2. Hiển thị mảng
        3.Tìm Max và Min
        4. Tính tổng các phần tử
        5. Tìm kiếm phần tử
        6. Đảo ngược mảng
        7. Thoát chương trình
        Lựa chọn của bạn (1-7):`;
        let choice=+prompt(menu);
        switch(choice){
            case 1: //Chức năng 1:Nhập dãy số
            let input=prompt("Nhập dãy số:");
            if(input){
                let tempArray=input.split(",");
                arr=[];// rest mảng cũ
                for(let i=0;i<tempArray.length;i++){
                    arr.push(Number(tempArray[i].trim()));
                }
                alert("Đã nhập mảng thành công !");
            }
            break;
            case 2:
            if(arr.length===0){
                alert("Mảng hiện đang trống!");
            }else{
                let displayStr="";
                for(let i=0;i<arr.length;i++){
                   displayStr+=arr[i];
                   if(i<arr.length-1) displayStr+="-";
                }
                alert("Mảng hiện tại:"+displayStr);
            }
            break;
            case 3:
            if(arr.length===0){
                alert("Mảng trống,không có giá trị Max/Min!");
            }else {
                let max=arr[0];
                let min=arr[0];
                for(let i=1;i<arr.length;i++){
                    if(arr[i]>max)
                    max=arr[i];
                if(arr[i]<min)
                min=arr[i];
                }
             alert("Giá trị lớn nhất: " + max + "\nGiá trị nhỏ nhất: " + min);
            }
            break;
            case 4:
    
                let sum=0;
                for(let num of arr){
                    sum+=num;
                }
                alert("Tổng giá trị các phần tử trong mảng là :"+sum);
                break;
                case 5: 
                let findNumber=+prompt("Nhập số cần tìm vị trí:");
                let foundIndex=-1;
                for(let i=0;i<arr.length;i++){
                    if(arr[i]===findNumber){
                        foundIndex=i;
                        break;
                    }
                }
                if(foundIndex!==-1){
                    alert("Số"+findNumber+"nằm ở vị trí index:"+foundIndex);
                }else{
                    alert("Không tìm thấy số"+findNumber+"trong mảng");
                }
                break;
                case 6:
                    if(arr.length===0){
                        alert("Mảng đang trống!");
                    }else{
                        arr.reverse();
                        alert("Mảng đã được đảo ngược!");
                    }
                    break;
                    case 7:
                        alert("Cảm ơn bạn đã sử dụng ứng dụng !. Tạm biệt");
                        loop=false;
                        break;
                        default:
                            alert("Lựa chọn không hợp lệ,vui lòng nhập từ 1 đến 7!");
                            break;
                            
        }
    }
