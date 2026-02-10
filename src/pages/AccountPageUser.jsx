import '../css/user.css';


export default function AccountPageUser(){

    alert(`Stay tuned on our website!`);

    return (
        <>
            <div className="content-user">
                <h2>Hello User!</h2>
                <div className="news">
                    <form>
                        <h3>Do you like F1?</h3>
                        <label>
                            <input type="radio" name="option" id="yes" />
                            Yes
                        </label>
                        <br />
                        <label>
                            <input type="radio" name="option" id="no" />
                            No
                        </label>
                        <br />
                        <button type='submit'>Submit</button>     
                    </form>
                </div>
                <div className="review">
                    <form>
                            <h3>Tell everybody your oppinion about this season!</h3>
                            <textarea name="message" rows="5" cols="30" placeholder="Scrie aici..."></textarea>
                            <br />
                            <div className="btn">
                                <button type="reset">Reset</button>
                                <button type='submit'>Submit</button>
                            </div>
                    </form> 
                </div>
                <div className="others-review">
                    <h3>This is what others say!</h3>
                    <ul className="oth-review">
                        {/* Aici se pun comentariile celorlalti */}
                        <li>
                            <h4>User1</h4>
                            <p>Best season!</p>
                        </li>
                        <li>
                            <h4>User2</h4>
                            <p>First time watching F1!</p>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    );
}