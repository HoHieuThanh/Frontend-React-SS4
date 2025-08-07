function handleUnionType(value: string | number) {
    if (typeof value === 'string') {
        console.log(`Chuỗi có ${value.length} ký tự`);
    } else {
        if(value % 2 === 0) {
            console.log(`Số chẵn`);
        }else {
            console.log(`Số lẻ`);
        }
    }
}
handleUnionType("Hello");
handleUnionType(2);
handleUnionType(3);