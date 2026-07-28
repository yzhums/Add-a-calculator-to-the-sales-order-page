pageextension 77100 "Sales Order Calculator Ext" extends "Sales Order"
{
    layout
    {
        addfirst(factboxes)
        {
            part("SalesOrderCalculator"; "Calculator Factbox")
            {
                ApplicationArea = All;
                Caption = 'Calculator';
            }
        }
    }
}