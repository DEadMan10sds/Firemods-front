import { Button } from "../ui/button"
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from "../ui/drawer"

export const NavbarDrawer = () => {
    return <Drawer direction="left">
        <DrawerTrigger asChild>
            <Button>Open</Button>
        </DrawerTrigger>
        <DrawerContent>
            <DrawerHeader>
                <DrawerTitle>FireMods</DrawerTitle>
            </DrawerHeader>
        </DrawerContent>
    </Drawer >
}