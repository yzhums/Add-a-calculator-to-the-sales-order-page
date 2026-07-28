page 77100 "Calculator Factbox"
{
    PageType = CardPart;
    Caption = 'Calculator';

    layout
    {
        area(Content)
        {
            usercontrol(Calculator; CalculatorAddIn)
            {
                ApplicationArea = All;
            }
        }
    }
}