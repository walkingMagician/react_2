import './People.css'
import male from './icons/male.png'
import female from './icons/female.png'

function People(props) 
{
    console.log(props);
    return(
        <div className="card-container">
            {
                Object.keys(props.db).map(element => 
                    {
                    return(
                        <div className='card' key={element}>  
                            <img src={props.db[element].photo} alt="Photo" />
                            <div className='name'>{props.db[element].name} {props.db[element].surname}</div>
                            <div className='gender'> 
                                <img src={props.db[element].pol === 'male' ? male : female} alt=""/>
                            </div>
                            <div className='age'>{props.db[element].age}</div>
                        </div>
                    )
                })
            }
        </div> 
    );
}

export default People;